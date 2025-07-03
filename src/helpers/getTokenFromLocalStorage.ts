import {userType} from "@/src/types";

export function getTokenFromLocalStorage(): userType | null {
	const user = localStorage.getItem("user");
	return user ? JSON.parse(user).token : null;
}