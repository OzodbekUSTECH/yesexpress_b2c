// src/lib/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import addressReducer from './features/addressSlice';
import userReducer from './features/userSlice';
import loaderSlice from './features/loaderSlice';
import cartReducer from './features/CartSlice';
import { AuthApi } from '../store/slices/AuthSlices';
import { UserApi } from '../store/slices/UserSlice';
import { InstitutionsApi } from '../store/slices/InstitutionSlices';
import {loadCartFromLocalStorage, saveCartToLocalStorage} from "@/src/helpers/saveCart";
import {loadUserFromLocalStorage, saveUserToLocalStorage} from '@/src/helpers/saveUser';


// Preload cart from localStorage
const preloadedState = {
	cart: loadCartFromLocalStorage() || { items: [] },
	user: loadUserFromLocalStorage() || { },
};

export const store = configureStore({
	reducer: {
		address: addressReducer,
		user: userReducer,
		loader: loaderSlice,
		cart: cartReducer,
		[AuthApi.reducerPath]: AuthApi.reducer,
		[UserApi.reducerPath]: UserApi.reducer,
		[InstitutionsApi.reducerPath]: InstitutionsApi.reducer,
	},
	preloadedState,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware()
			.concat(AuthApi.middleware)
			.concat(UserApi.middleware)
			.concat(InstitutionsApi.middleware),
});

// Subscribe to cart updates and save to localStorage
// Subscribe to cart updates and save to localStorage
store.subscribe(() => {
	saveCartToLocalStorage(store.getState().cart);
	saveUserToLocalStorage(store.getState().user);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
