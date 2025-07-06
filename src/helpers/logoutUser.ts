export async function logoutUser() {
	try {
		// 1. Remove token cookie via API route
		await fetch('/api/remove-token', {
			method: 'POST',
		});

		// 2. Remove user from localStorage
		localStorage.removeItem('user');

		window.location.reload();

	} catch (error) {
		console.error('Logout failed:', error);
	}
}