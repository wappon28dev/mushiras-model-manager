import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  component: ProgressBar,
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default = {
  args: {
    value: 50,
    label: "Progress",
  },
} satisfies Story;

export const Indeterminate = {
  args: {
    value: 0,
    label: "Loading...",
    isIndeterminate: true,
  },
} satisfies Story;
