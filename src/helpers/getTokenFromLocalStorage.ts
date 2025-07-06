
export function getTokenFromLocalStorage(): string | null {
	const user = localStorage.getItem("user");
	return user ? JSON.parse(user).token : null;
}