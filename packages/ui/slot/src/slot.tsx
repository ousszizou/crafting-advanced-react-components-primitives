import * as React from "react";

interface SlotProps extends React.HTMLAttributes<HTMLElement> { }

export const Slot = React.forwardRef<HTMLDivElement, SlotProps>(({ children, ...props }, ref) => {
  return <div {...props} ref={ref}>
    {children}
  </div>
});

Slot.displayName = "Slot"; // It's good practice to set a displayName for components wrapped with higher order components like forwardRef.
