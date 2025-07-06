
export const saveCartToLocalStorage = (cart: any) => {
	if (typeof window === 'undefined') return;
	try {
		localStorage.setItem('cart', JSON.stringify(cart));
	} catch (e) {
		console.error('Failed to save cart to localStorage:', e);
	}
};

export const loadCartFromLocalStorage = () => {
	if (typeof window === 'undefined') return undefined;
	try {
		const cart = localStorage.getItem('cart');
		return cart ? JSON.parse(cart) : undefined;
	} catch (e) {
		console.error('Failed to load cart from localStorage:', e);
		return undefined;
	}
};