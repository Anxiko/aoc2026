export const countFrequencies = <T>(elements: T[]): Map<T, number> => {
	return elements.reduce(
		(frequencies, element) =>
			frequencies.set(element, (frequencies.get(element) ?? 0) + 1),
		new Map(),
	);
};
