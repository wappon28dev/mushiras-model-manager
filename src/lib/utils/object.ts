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

export async function waitMs(ms: number): Promise<void> {
  await new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
