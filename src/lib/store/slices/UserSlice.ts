import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {getTokenFromLocalStorage} from "@/src/helpers/getTokenFromLocalStorage";
import {addressType, userType} from "@/src/types";

export const UserApi = createApi({
	reducerPath: 'UserApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://api.yesexpress.uz/api/',
		prepareHeaders: (headers) => {
			const token = getTokenFromLocalStorage() // Dynamically fetch token
			if (token) {
				headers.set("Authorization", `Token ${token}`);
			}
			return headers;
		},
	}),
	tagTypes: ['user', 'address'],
	endpoints: (builder) => ({
		getUserInfo: builder.query<userType, void>({
			query: () => ({
				url: '/users/me/',
				method: 'GET'
			}),
			providesTags: ['user']
		}),
		getUserAddresses: builder.query<addressType[], void>({
			query: () => ({
				url: '/addresses/',
				method: 'GET'
			}),
			providesTags: ['address']
		}),
		updateUserAddress: builder.mutation<addressType, { body: Partial<addressType>; id: number }>({
			query: ({body, id}) => ({
				url: `/addresses/${id}/`,
				method: 'PATCH',
				body: body
			}),
			invalidatesTags: ['address']
		}),
		addUserAddress: builder.mutation<addressType, Partial<addressType> >({
			query: (data) => ({
				url: `/addresses/`,
				method: 'POST',
				body: data
			}),
			invalidatesTags: ['address']
		})
	}),
});

export const {
	useGetUserInfoQuery,
	useGetUserAddressesQuery,
	useUpdateUserAddressMutation,
	useAddUserAddressMutation
} = UserApi;