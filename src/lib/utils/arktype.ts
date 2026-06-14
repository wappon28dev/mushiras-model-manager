/* eslint-disable perfectionist/sort-imports */
/* eslint-disable no-restricted-imports */

/// CONFIGURATION SIDE EFFECT START ///
// ref: https://arktype.io/docs/configuration#onundeclaredkey
// IMPORTANT: global config must be imported before importing anything from "arktype".

import "./arktype-config";
import { type } from "arktype";

/// CONFIGURATION SIDE EFFECT END ///

import type { Brand } from "@ark/util";
import type { ArkErrors, distill, Type } from "arktype";
import type { ArrayElement } from "type-fest";
import { R } from "@praha/byethrow";
import { getEntries } from "@/lib/utils/entries";

export { type };

export function wrapValidation<D>(out: D | ArkErrors): R.Result<D, ArkErrors> {
  if (out instanceof type.errors) {
    return R.fail(out);
  }
  return R.succeed(out) as R.Success<D>;
}

export function literalArr2union<const T extends readonly string[]>(arr: T): Type<ArrayElement<T>> {
  return arr.map((a) => type(`'${a}'`)).reduce((a, b) => a.or(b)) as Type<ArrayElement<T>>;
}

export function literalArr2unionWithDescription<
  const T extends Record<string, string>,
>(
  obj: T,
): Type<keyof T & string> {
  const entries = getEntries(obj);

  if (entries.length === 0) {
    throw new Error("literalArr2unionWithDescription: entries must not be empty");
  }

  return entries
    .map(([k, d]) => type(`'${k}'`).describe(d))
    .reduce((a, b) => a.or(b)) as Type<keyof T & string>;
}

export function literalUnion2arr<const T extends string>(t: Type<T>): T[] {
  return t.select("unit").map((u) => u.unit) as T[];
}

type UnbrandIfBranded<T> = T extends Brand<infer Base, any> ? Base : T;

/** brand を剥がした上で distill した入力型（morph 反映前） */
export type InferIn<TSchema extends Type> = distill.In<UnbrandIfBranded<TSchema["t"]>>;

/** brand を剥がした上で distill した出力型（morph 反映後） */
export type InferOut<TSchema extends Type> = distill.Out<UnbrandIfBranded<TSchema["t"]>>;
