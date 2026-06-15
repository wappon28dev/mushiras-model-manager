import deepFreeze from "deep-freeze";

export function maybeDeepFreeze<T>(value: T): T {
  try {
    if (value !== null && typeof value === "object") {
      return deepFreeze(value) as T;
    }
  } catch {
    // Ignore error if it's already frozen or not freezable
  }
  return value;
}
