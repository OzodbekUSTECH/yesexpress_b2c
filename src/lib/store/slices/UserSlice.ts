import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {getTokenFromLocalStorage} from "@/src/helpers/getTokenFromLocalStorage";
import {userType} from "@/src/types";

export const UserApi = createApi({
	reducerPath: 'UserApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://api.yesexpress.uz/api/',
		prepareHeaders: (headers) => {
			const token = getTokenFromLocalStorage() // Dynamically fetch token
			if (token) {
				headers.set("Authorization", `Bearer ${token}`);
			}
			return headers;
		},
	}),
	tagTypes: ['user'],
	endpoints: (builder) => ({
		getUserInfo: builder.query<void, userType>({
			query: () => ({
				url: '/users/me/',
				method: 'GET'
			}),
			providesTags: ['user']
		}),

	}),
});

export const {
	useGetUserInfoQuery,
} = UserApi;