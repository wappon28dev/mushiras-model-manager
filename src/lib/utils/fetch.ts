import { R } from "@praha/byethrow";

export type RequestError<E extends object | unknown = unknown>
  = | { name: "NETWORK_ERROR"; error: Error }
    | { name: "RESPONSE_ERROR"; error: E };

export type RequestResult<S extends object, E extends object | unknown = unknown>
  = R.ResultMaybeAsync<S, RequestError<E>>;

function parseJson<S extends object>(res: Response): R.ResultAsync<S, never> {
  return R.try({
    try: async () => res.json() as Promise<S>,
    catch: () => {
      throw new Error("Failed to parse JSON response", { cause: res });
    },
  });
}

const fetchSafe = R.fn({
  try: (...args: Parameters<typeof fetch>) => fetch(...args),
  catch: (e): RequestError => ({
    name: "NETWORK_ERROR",
    error: new Error("Network error occurred during fetch", { cause: e }),
  }),
});

export function fetchResult<S extends object>(
  ...args: Parameters<typeof fetch>
): RequestResult<S> {
  return R.pipe(
    fetchSafe(...args),
    R.andThen((res) => {
      if (!res.ok) {
        console.error(res);
        return R.fail({ name: "RESPONSE_ERROR", error: new Error("Response error occurred", { cause: res }) });
      }
      return R.succeed(res);
    }),
    R.andThen((res) => parseJson<S>(res)),
  );
}

export function fetchResultWithError<S extends object, E extends object>(
  ...args: Parameters<typeof fetch>
): RequestResult<S, E> {
  // @ts-expect-error: TODO
  return R.pipe(
    fetchSafe(...args),
    R.andThen((res) => {
      if (!res.ok) {
        return R.pipe(
          parseJson<E>(res),
          R.andThen((e) => R.fail({ name: "RESPONSE_ERROR", error: e })),
        );
      }

      return parseJson<S>(res);
    }),
  );
}
