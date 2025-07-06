export const saveUserToLocalStorage = (user: any) => {
	if (typeof window === 'undefined') return;
	try {
		localStorage.setItem('user', JSON.stringify(user));
	} catch (e) {
		console.error('Failed to save cart to localStorage:', e);
	}
};

export const loadUserFromLocalStorage = () => {
	if (typeof window === 'undefined') return undefined;
	try {
		const user = localStorage.getItem('user');
		return user ? JSON.parse(user) : undefined;
	} catch (e) {
		console.error('Failed to load cart from localStorage:', e);
		return undefined;
	}
};