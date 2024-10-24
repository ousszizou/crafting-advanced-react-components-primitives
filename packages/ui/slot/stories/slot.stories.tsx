import type { Meta, StoryObj } from "@storybook/react";
import { Slot } from "../src/slot";

const meta = {
  component: Slot,
} as Meta<typeof Slot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Start: Story = {
  name: "Slot Start",
  render: () => (
    <Slot>
      <div>Hello</div>
    </Slot>
  ),
};
