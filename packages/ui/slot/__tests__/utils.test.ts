import { test, expect, vi } from "vitest";
import { mergeProps } from "../src/utils";

test("overrides simple props with childProps over slotProps", () => {
	const slotProps = { type: "button", "aria-label": "slot button" };
	const childProps = { type: "submit", "aria-label": "child button" };
	const result = mergeProps(slotProps, childProps);
	expect(result).toEqual({ type: "submit", "aria-label": "child button" });
});

test("merges event handlers from both slotProps and childProps", async () => {
  const callOrder: string[] = [];
  const slotClick = vi.fn(() => callOrder.push('slot'));
  const childClick = vi.fn(() => callOrder.push('child'));
  const slotProps = { onClick: slotClick };
  const childProps = { onClick: childClick };

  const result = mergeProps(slotProps, childProps);
  await result.onClick();

  expect(slotClick).toHaveBeenCalled();
  expect(childClick).toHaveBeenCalledTimes(1);
  expect(callOrder).toEqual(['slot', 'child']);
});

test("merges styles from both slotProps and childProps, with childProps taking precedence", () => {
    const slotProps = { style: { color: "blue", fontSize: "14px" } };
    const childProps = { style: { color: "red", padding: "5px" } };
    const result = mergeProps(slotProps, childProps);

    expect(result.style).toEqual({
      color: "red",
      fontSize: "14px",
      padding: "5px",
    });
  });

test("concatenates class names from both slotProps and childProps", () => {
  const slotProps = { className: "btn-primary" };
  const childProps = { className: "btn-large" };
  const result = mergeProps(slotProps, childProps);

  expect(result.className).toBe("btn-primary btn-large");
});
