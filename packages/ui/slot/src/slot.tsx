interface SlotProps extends React.HTMLAttributes<HTMLElement> { }
export const Slot = ({ children }: SlotProps) => {
  return <span>{children}</span>
};
