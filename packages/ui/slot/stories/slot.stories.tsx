import type { Meta, StoryObj } from "@storybook/react";
import { Slot } from "../src/slot";
import { useEffect, useRef } from "react";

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

export const ForwardingRef: Story = {
  name: "Slot Forwarding Ref",
  render: () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (ref.current) {
        console.log("Ref is attached to:", ref.current);
      }
    }, []);

    return (
      <Slot ref={ref}>
        <div>Slot Forwarding Ref</div>
      </Slot>
    );
  },
};
