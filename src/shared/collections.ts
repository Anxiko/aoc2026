export const countFrequencies = <T>(elements: T[]): Map<T, number> => {
	return elements.reduce(
		(frequencies, element) =>
			frequencies.set(element, (frequencies.get(element) ?? 0) + 1),
		new Map(),
	);
};

export const isNonNullishArray = <T>(
	elements: T[],
): elements is NonNullable<T>[] => {
	return elements.every((e) => e !== null);
};
