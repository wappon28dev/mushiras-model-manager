import { useEffect, useRef, useState } from "react";
import { ModelManifest } from "@/entities/model-manifest";
import { fetchResultWithProgress } from "@/lib/utils/fetch";

export type DownloadStatus = "IDLE" | "LOADING" | "BUFFERING" | "SUCCESS" | "ERROR" | "ABORTED";

export type UseDownloadResult = {
  progress: number;
  status: DownloadStatus;
  startDownload: () => Promise<void>;
  cancelDownload: () => void;
};

export function useDownload(): UseDownloadResult {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<DownloadStatus>("IDLE");
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortControllerRef.current?.abort(), []);

  const startDownload = async (): Promise<void> => {
    setStatus("LOADING");
    setProgress(0);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const targetUrl = `/models/${ModelManifest.CURRENT.date}.jsonb`;
    const result = await fetchResultWithProgress<object>(targetUrl, {
      signal: controller.signal,
      onProgress: (loaded, total) => {
        const expectedTotal = total > 0 ? total : ModelManifest.CURRENT.size;
        const percent = expectedTotal > 0 ? Math.min(Math.round((loaded / expectedTotal) * 100), 100) : 0;
        setProgress(percent);
      },
    });

    if (controller.signal.aborted) {
      setStatus("ABORTED");
      return;
    }

    if (result.type === "Success") {
      setStatus("SUCCESS");
    } else {
      const err = result.error;
      if (err.name === "NETWORK_ERROR" && err.error.name === "AbortError") {
        setStatus("ABORTED");
      } else {
        setStatus("ERROR");
      }
    }
  };

  const cancelDownload = (): void => {
    abortControllerRef.current?.abort();
    setStatus("ABORTED");
  };

  return { progress, status, startDownload, cancelDownload };
}
