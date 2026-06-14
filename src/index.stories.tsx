import type { Meta, StoryObj } from "@storybook/web-components-vite";
import "./index";

const meta: Meta = {
  component: "mushiras-model-manager",
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: {
    name: "John Doe",
  },
};
