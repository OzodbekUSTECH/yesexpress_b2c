// src/lib/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import addressReducer from './features/addressSlice';
import userReducer from './features/userSlice'; // ✅ Import userSlice
import { AuthApi } from '@/src/lib/store/slices/AuthSlices';
import { UserApi } from '@/src/lib/store/slices/UserSlice'
import loaderSlice from "@/src/lib/store/features/loaderSlice";
import cartReducer from '@/src/lib/store/features/CartSlice';
import {InstitutionsApi} from "@/src/lib/store/slices/InstitutionSlices";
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
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware()
			.concat(AuthApi.middleware)
			.concat(UserApi.middleware)
			.concat(InstitutionsApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
