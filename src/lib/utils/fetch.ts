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

export function fetchResultWithProgress<S extends object>(
  input: string | URL | Request,
  init?: RequestInit & { onProgress?: (loaded: number, total: number) => void },
): RequestResult<S> {
  const { onProgress, ...fetchOptions } = init || {};
  return R.pipe(
    fetchSafe(input, fetchOptions),
    R.andThen((res) => {
      if (!res.ok) {
        console.error(res);
        return R.fail({ name: "RESPONSE_ERROR", error: new Error("Response error occurred", { cause: res }) });
      }
      return R.succeed(res);
    }),
    R.andThen((res) => R.try({
      try: async () => {
        const reader = res.body?.getReader();
        if (!reader) {
          return res.json() as Promise<S>;
        }
        const contentLengthStr = res.headers.get("content-length");
        const total = contentLengthStr !== null ? Number.parseInt(contentLengthStr, 10) : 0;
        let loaded = 0;
        const chunks: Uint8Array[] = [];

        for (;;) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          chunks.push(value);
          loaded += value.length;
          if (onProgress) {
            onProgress(loaded, total);
          }
        }

        const allChunks = new Uint8Array(loaded);
        let offset = 0;
        for (const chunk of chunks) {
          allChunks.set(chunk, offset);
          offset += chunk.length;
        }

        const text = new TextDecoder("utf-8").decode(allChunks);
        return JSON.parse(text) as S;
      },
      catch: (e) => {
        throw new Error("Failed to read stream or parse JSON response", { cause: e });
      },
    })),
  );
}
