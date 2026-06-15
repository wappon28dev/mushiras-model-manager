import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { ModelManifest } from "@/entities/model-manifest";
import { Download } from ".";

const manifest = ModelManifest.from(ModelManifest.CURRENT);
const meta: Meta<typeof Download> = {
  component: Download,
  args: {
    manifest,
  },
};

export default meta;
type Story = StoryObj<typeof Download>;

export const Idle = {
  args: {
    state: {
      status: "IDLE",
      progress: 0,
      startDownload: () => Promise.resolve(),
      cancelDownload: () => {},
    },
  },
} satisfies Story;

export const Loading = {
  args: {
    state: {
      status: "LOADING",
      progress: 45,
      startDownload: () => Promise.resolve(),
      cancelDownload: () => {},
    },
  },
} satisfies Story;

export const Buffering = {
  render: (args) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 99 ? prev + 1 : prev));
      }, 100);
      return () => {
        clearInterval(interval);
      };
    }, []);

    return (
      <Download
        {...args}
        state={{
          status: "BUFFERING",
          progress,
          startDownload: () => Promise.resolve(),
          cancelDownload: () => {},
        }}
      />
    );
  },
} satisfies Story;

export const Success = {
  args: {
    state: {
      status: "SUCCESS",
      progress: 100,
      startDownload: () => Promise.resolve(),
      cancelDownload: () => {},
    },
  },
} satisfies Story;

export const ErrorState = {
  args: {
    state: {
      status: "ERROR",
      progress: 72,
      startDownload: () => Promise.resolve(),
      cancelDownload: () => {},
    },
  },
} satisfies Story;

export const Aborted = {
  args: {
    state: {
      status: "ABORTED",
      progress: 30,
      startDownload: () => Promise.resolve(),
      cancelDownload: () => {},
    },
  },
} satisfies Story;
