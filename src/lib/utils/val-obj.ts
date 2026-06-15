import type { ArkErrors, Type } from "arktype";
import type { ReadonlyDeep, UnknownRecord } from "type-fest";
import type { InferIn, InferOut } from "@/lib/utils/arktype";
import { R } from "@praha/byethrow";
import { wrapValidation } from "@/lib/utils/arktype";
import { maybeDeepFreeze } from "@/lib/utils/object";
import { memoizeOnce } from "./memo";

export type ValObjStatics<TSchema extends Type, TInstance> = {
  SCHEMA: TSchema;
  from: (val: InferIn<TSchema>) => TInstance;
  tryFrom: (val: InferIn<TSchema>) => R.Result<TInstance, ArkErrors>;
};

type ValObjBuilder<TSchema extends Type, TInstance> = ValObjStatics<TSchema, TInstance> & {
  extends: <TExt extends UnknownRecord>(
    ext: TExt & ThisType<TExt & ValObjStatics<TSchema, TInstance>>,
  ) => TExt & ValObjStatics<TSchema, TInstance>;
};

type ValObjInstanceBuilder<TVal> = {
  extends: {
    <TExt extends UnknownRecord>(
      make: (val: TVal) => TExt,
    ): (val: TVal) => { readonly val: ReadonlyDeep<TVal> } & TExt;

    <TExt extends UnknownRecord, TResolved>(
      make: (val: TVal) => TExt,
      options: { resolver: (val: TVal) => TResolved },
    ): (val: TVal) => { readonly val: ReadonlyDeep<TVal> } & TExt & { valResolved: () => ReadonlyDeep<TResolved> };
  };
};

export function createValObj<TSchema extends Type, TInstance>(
  schema: TSchema,
  make: (val: InferOut<TSchema>) => TInstance,
): ValObjBuilder<TSchema, TInstance> {
  const base: ValObjStatics<TSchema, TInstance> = {
    SCHEMA: schema,
    from(val: unknown): TInstance {
      return maybeDeepFreeze(make(schema.from(val) as InferOut<TSchema>));
    },
    tryFrom(val: unknown): R.Result<TInstance, ArkErrors> {
      return R.pipe(
        wrapValidation(schema(val)),
        R.map((v) => maybeDeepFreeze(make(v as InferOut<TSchema>))),
      );
    },
  };

  return {
    ...base,
    extends<TExt extends UnknownRecord>(
      ext: TExt & ThisType<TExt & ValObjStatics<TSchema, TInstance>>,
    ): TExt & ValObjStatics<TSchema, TInstance> {
      return { ...base, ...ext };
    },
  };
}

export function createValObjInstance<TVal>(): ValObjInstanceBuilder<TVal> {
  return {
    extends<TExt extends UnknownRecord, TResolved>(
      make: (val: TVal) => TExt,
      options?: { resolver: (val: TVal) => TResolved },
    ): (val: TVal) =>
        | ({ readonly val: ReadonlyDeep<TVal> } & TExt)
        | ({ readonly val: ReadonlyDeep<TVal> } & TExt & { valResolved: () => ReadonlyDeep<TResolved> }) {
      return (val: TVal) => {
        const ext = make(val);
        const resolved = options?.resolver == null
          ? {}
          : {
              valResolved: memoizeOnce(
                () => maybeDeepFreeze(options.resolver(val)) as ReadonlyDeep<TResolved>,
              ),
            };

        const instance = { val: val as ReadonlyDeep<TVal>, ...ext, ...resolved };
        return maybeDeepFreeze(instance);
      };
    },
  };
}
