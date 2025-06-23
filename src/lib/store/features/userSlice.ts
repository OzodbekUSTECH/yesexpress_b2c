// src/lib/store/slices/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
	first_name: string | null;
	last_name: string | null;
	phone_number: string | null;
	token: string | null;
}

const initialState: UserState = {
	first_name: null,
	last_name: null,
	phone_number: null,
	token: null,
};

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		setUser(state, action: PayloadAction<Omit<UserState, 'isAuthenticated'>>) {
			const { first_name, phone_number, last_name, token } = action.payload;
			state.first_name = first_name;
			state.last_name = last_name;
			state.phone_number = phone_number;
			state.token = token;

			localStorage.setItem('user', JSON.stringify(action.payload));
		},
		clearUser(state) {
			state.first_name = null;
			state.last_name = null;
			state.phone_number = null;
			state.token = null;
		},
	},
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
