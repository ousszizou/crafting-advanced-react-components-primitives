import * as React from "react";

interface SlotProps extends React.HTMLAttributes<HTMLElement> { }

export const Slot = React.forwardRef<HTMLElement, SlotProps>(({ children, ...SlotProps }, ref) => {
  if (React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...SlotProps,
      ...children.props,
      ref
    });
  }
  return React.Children.count(children) > 1 ? React.Children.only(children) : null;
});

Slot.displayName = "Slot"; // It's good practice to set a displayName for components wrapped with higher order components like forwardRef.
