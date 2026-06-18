import type { ReactElement } from "react";
import type { UseDownloadResult } from "./use-download";
import type { ModelManifest } from "@/entities/model-manifest";
import { HStack, styled as p, VStack } from "panda/jsx";
import { createContext, useContext } from "react";
import { match } from "ts-pattern";
import { IconText } from "@/components/IconText";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const DownloadStateContext = createContext<UseDownloadResult>({
  status: "IDLE",
  progress: 0,
  startDownload: () => Promise.resolve(),
  cancelDownload: () => {},
});

function Progress(): ReactElement {
  const { status, progress } = useContext(DownloadStateContext);

  return (
    <ProgressBar
      isIndeterminate={status === "LOADING"}
      label={
        match(status)
          .with("IDLE", () => "準備完了")
          .with("LOADING", () => "ダウンロード中...")
          .with("BUFFERING", () => "ダウンロード中...")
          .with("SUCCESS", () => "ダウンロード成功")
          .with("ERROR", () => "ダウンロード失敗")
          .with("ABORTED", () => "ダウンロード中止")
          .exhaustive()
      }
      status={
        match(status)
          .with("SUCCESS", () => "success" as const)
          .with("ERROR", "ABORTED", () => "error" as const)
          .otherwise(() => undefined)
      }
      style={{
        opacity: status === "IDLE" ? 0 : 1,
      }}
      transition="opacity 0.5s ease-out"
      value={status === "SUCCESS" ? 100 : progress}
      w="full"
    />
  );
}

function Buttons(): ReactElement {
  const { status, cancelDownload, startDownload } = useContext(DownloadStateContext);
  const isDownloading = ["LOADING", "BUFFERING"].includes(status);

  return (
    <HStack ml="auto" w="fit-content">
      {isDownloading && (
        <Button
          onClick={() => {
            cancelDownload();
          }}
          size="sm"
          variant="errorLight"
        >
          <IconText
            icon={<IconMaterialSymbolsClose />}
          >
            中止
          </IconText>
        </Button>
      )}
      <Button
        isDisabled={isDownloading}
        isPending={isDownloading}
        onClick={() => {
          void startDownload();
        }}
        px="3"
        py="1"
        size="sm"
        style={{
          display: status === "SUCCESS" ? "none" : undefined,
        }}
        variant={
          match(status)
            .with("IDLE", "ABORTED", () => "primary" as const)
            .otherwise(() => "primaryLight" as const)
        }
      >
        {
          match(status)
            .with("IDLE", () => (
              <IconText
                icon={<IconMaterialSymbolsDownload />}
              >
                ダウンロード
              </IconText>
            ))
            .with("BUFFERING", "LOADING", () => (
              <IconText
                icon={<></>}
              >
                ダウンロード中
              </IconText>
            ))
            .with("SUCCESS", () => null)
            .with("ERROR", () => (
              <IconText
                icon={<IconMaterialSymbolsRestartAlt />}
              >
                再試行
              </IconText>
            ))
            .with("ABORTED", () => (
              <IconText
                icon={<IconMaterialSymbolsResume />}
              >
                再開
              </IconText>
            ))
            .exhaustive()
        }
      </Button>
    </HStack>
  );
}

export function Download(
  {
    manifest,
    state,
  }: {
    manifest: ModelManifest;
    state: UseDownloadResult;
  },
): ReactElement {
  return (
    <DownloadStateContext.Provider value={state}>
      <VStack alignItems="flex-start">
        <IconText
          icon={<IconMaterialSymbolsCloudDownload />}
        >
          <p.div fontSize="lg" fontWeight="bold">
            モデルのダウンロード
          </p.div>
        </IconText>
        <p.hr color="mrz-secondary" w="full" />
        <p.div>
          地図の描画には, 伝承データのダウンロードが必要です.
        </p.div>
        <HStack color="mrz-secondary" fontSize="sm">
          <p.p fontWeight="bold">モデル情報:</p.p>
          <p.code>{manifest.getVersionString()}</p.code>
          <p.p userSelect="none">|</p.p>
          <p.code>{manifest.toSizeString()}</p.code>
        </HStack>
        <Progress />
        <Buttons />
      </VStack>
    </DownloadStateContext.Provider>
  );
}
