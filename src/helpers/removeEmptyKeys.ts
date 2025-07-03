export function removeEmptyKeys<T extends Record<string | number, any>>(obj: T): Partial<T> {
	return Object.fromEntries(
		Object.entries(obj).filter(
			([_, value]) => value !== null && value !== undefined && value !== '' && value !== 0
		)
	) as Partial<T>;
}
