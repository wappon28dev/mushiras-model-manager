import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ArgsStoryFn } from "storybook/internal/types";
import { createRef, useEffect } from "react";
import { IconText } from "@/components/IconText";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

const renderWithFocus: ArgsStoryFn = (args) => {
  const ref = createRef<HTMLButtonElement>();
  useEffect(() => {
    if (ref.current != null) {
      ref.current.setAttribute("data-focus-visible", "true");
    }
  }, []);

  return <Button {...args} ref={ref} />;
};

export const Primary = {
  args: {
    children: "開始",
    variant: "primary",
  },
} satisfies Story;

export const PrimaryWithFocus = {
  args: {
    children: "開始",
    variant: "primary",
  },
  render: renderWithFocus,
} satisfies Story;

export const PrimaryWithIconText = {
  args: {
    variant: "primary",
    children: (
      <IconText
        icon={<IconMaterialSymbolsAdd />}
      >
        追加
      </IconText>
    ),
  },
};

export const Disabled = {
  args: {
    children: "開始",
    variant: "primary",
    isDisabled: true,
  },
} satisfies Story;

export const PrimaryLight = {
  args: {
    children: "開始",
    variant: "primaryLight",
  },
} satisfies Story;

export const PrimaryLightWithFocus = {
  args: {
    children: "開始",
    variant: "primaryLight",
  },
  render: renderWithFocus,
} satisfies Story;

export const Error = {
  args: {
    children: "削除",
    variant: "error",
  },
};

export const ErrorWithFocus = {
  args: {
    children: "削除",
    variant: "error",
  },
  render: renderWithFocus,
} satisfies Story;

export const ErrorLight = {
  args: {
    children: "削除",
    variant: "errorLight",
  },
} satisfies Story;

export const ErrorLightWithFocus = {
  args: {
    children: "削除",
    variant: "errorLight",
  },
  render: renderWithFocus,
} satisfies Story;

export const Outlined = {
  args: {
    children: "詳細",
    variant: "outlined",
  },
} satisfies Story;

export const OutlinedWithFocus = {
  args: {
    children: "詳細",
    variant: "outlined",
  },
  render: renderWithFocus,
} satisfies Story;

export const Small = {
  args: {
    children: "開始",
    variant: "primary",
    size: "sm",
  },
} satisfies Story;

export const SmallWithFocus = {
  args: {
    children: "開始",
    variant: "primary",
    size: "sm",
  },
  render: renderWithFocus,
} satisfies Story;

export const SmallWithIconText = {
  args: {
    variant: "error",
    size: "sm",
    children: (
      <IconText
        icon={<IconMaterialSymbolsDeleteForever />}
      >
        削除
      </IconText>
    ),
  },
} satisfies Story;
