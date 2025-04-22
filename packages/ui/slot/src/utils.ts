// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export type AnyProps = Record<string, any>;

export const mergeProps = (slotProps: AnyProps, childProps: AnyProps) => {
	const overrideProps = { ...childProps };
	for (const propName in childProps) {
		const slotPropValue = slotProps[propName];
		const childPropValue = childProps[propName];
		const isHandler = /^on[A-Z]/.test(propName);
		// merge handlers
		if (isHandler) {
			if (slotPropValue && childPropValue) {
				overrideProps[propName] = (...args: unknown[]) => {
					slotPropValue(...args);
					childPropValue(...args);
				};
			} else if (slotPropValue) {
				overrideProps[propName] = slotPropValue;
			}
		}
		// merge styles
		if (propName === "style") {
			overrideProps[propName] = {
				...slotPropValue,
				...childPropValue,
			};
		}
		// merge classes
		if (propName === "className") {
			overrideProps[propName] = [slotPropValue, childPropValue]
				.filter(Boolean)
				.join(" ");
		}
	}
	return { ...slotProps, ...overrideProps };
};
