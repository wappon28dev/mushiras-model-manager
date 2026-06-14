import type { Entries, UnknownRecord, ValueOf } from "type-fest";

type FromEntries<E extends ReadonlyArray<readonly [PropertyKey, unknown]>> = {
  [K in E[number] as K[0]]: K[1];
};

export function getKeys<T extends UnknownRecord>(
  obj: T,
): Array<keyof T> {
  return Object.keys(obj);
}

export function getValues<T extends UnknownRecord>(
  obj: T,
): Array<ValueOf<T>> {
  return Object.values(obj) as Array<ValueOf<T>>;
}

export function getEntries<T extends UnknownRecord>(
  obj: T,
): Entries<T> {
  return Object.entries(obj) as unknown as Entries<T>;
}

export function fromEntries<
  const E extends ReadonlyArray<readonly [PropertyKey, unknown]>,
>(entries: E): FromEntries<E> {
  return Object.fromEntries(entries) as FromEntries<E>;
}
