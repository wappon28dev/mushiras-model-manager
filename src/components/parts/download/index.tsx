import type { ReactElement } from "react";
import type { UseDownloadResult } from "./use-download";
import type { ModelManifest } from "@/entities/model-manifest";
import { HStack, styled as p, VStack } from "panda/jsx";
import { token } from "panda/tokens";
import { IconText } from "@/components/IconText";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function Download(
  {
    manifest,
    state: { progress, status, startDownload, cancelDownload },
  }: {
    manifest: ModelManifest;
    state: UseDownloadResult;
  },
): ReactElement {
  return (
    <VStack alignItems="flex-start">
      <IconText
        icon={<IconMaterialSymbolsCloudDownload />}
      >
        <p.div fontSize="lg" fontWeight="bold">
          モデルのダウンロードが必要です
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
      {(status === "LOADING" || status === "BUFFERING") && (
        <ProgressBar
          isIndeterminate={status === "LOADING"}
          label="進捗"
          value={progress}
          w="full"
        />
      )}
      <HStack ml="auto" w="fit-content">
        {(status === "LOADING" || status === "BUFFERING") && (
          <p.button
            bg="mrz-errorContainer"
            borderRadius="md"
            cursor="pointer"
            onClick={() => {
              cancelDownload();
            }}
            px="3"
            py="1"
          >
            <IconText
              icon={<IconMaterialSymbolsClose />}
            >
              中止
            </IconText>
          </p.button>
        )}
        <Button
          borderRadius="md"
          cursor="pointer"
          isPending={status === "LOADING" || status === "BUFFERING"}
          onClick={() => {
            void startDownload();
          }}
          px="3"
          py="1"
          style={{
            backgroundColor: token(status === "IDLE" ? "colors.mrz-primary" : "colors.mrz-primaryContainer"),
            color: token(status === "IDLE" ? "colors.mrz-onPrimary" : "colors.mrz-onPrimaryContainer"),
          }}
        >
          <IconText
            icon={
              !(status === "LOADING" || status === "BUFFERING") ? <IconMaterialSymbolsDownload /> : <></>
            }
          >
            ダウンロード
          </IconText>
        </Button>
      </HStack>
    </VStack>
  );
}
