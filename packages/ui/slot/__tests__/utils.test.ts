import { test, expect } from "vitest";
import { mergeProps } from "../src/utils";

test("overrides simple props with childProps over slotProps", () => {
	const slotProps = { type: "button", "aria-label": "slot button" };
	const childProps = { type: "submit", "aria-label": "child button" };
	const result = mergeProps(slotProps, childProps);
	expect(result).toEqual({ type: "submit", "aria-label": "child button" });
});
