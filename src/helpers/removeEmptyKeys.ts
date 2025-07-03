export function removeEmptyKeys<T extends Record<string | number, any | number>>(obj: T): Partial<T> {
	// @ts-ignore
	return Object.fromEntries(
		Object.entries(obj).filter(
			([_, value]) => value !== null && value !== undefined && value !== '' && value !== 0
		)
	);
}
