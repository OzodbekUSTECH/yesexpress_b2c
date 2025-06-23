// src/lib/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import addressReducer from './features/addressSlice';
import userReducer from './features/userSlice'; // ✅ Import userSlice
import { AuthApi } from '@/src/lib/store/slices/AuthSlices';
import { UserApi } from '@/src/lib/store/slices/UserSlice'
import loaderSlice from "@/src/lib/store/features/loaderSlice";

export const store = configureStore({
	reducer: {
		address: addressReducer,
		user: userReducer,
		loader: loaderSlice,
		[AuthApi.reducerPath]: AuthApi.reducer,
		[UserApi.reducerPath]: UserApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware()
			.concat(AuthApi.middleware)
			.concat(UserApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
