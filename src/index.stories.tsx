import type { Meta, StoryObj } from "@storybook/web-components-vite";
import "./index";

const meta: Meta = {
  component: "mushiras-model-manager",
};

export default meta;

export const Primary: StoryObj = {
  args: {
    name: "John Doe",
  },
};
