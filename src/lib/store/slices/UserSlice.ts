import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {getTokenFromLocalStorage} from "@/src/helpers/getTokenFromLocalStorage";
import {addressType, cardType, promoError, promoType, userType} from "@/src/types";

export const UserApi = createApi({
	reducerPath: 'UserApi',
	baseQuery: fetchBaseQuery({
		baseUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/`,
		prepareHeaders: (headers) => {
			const token = getTokenFromLocalStorage() // Dynamically fetch token
			if (token) {
				headers.set("Authorization", `Token ${token}`);
			}
			return headers;
		},
	}),
	tagTypes: ['user', 'address', 'cards', 'promo'],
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
		}),
		getUserCards: builder.query<{"status": string, "data": cardType[]}, void>({
			query: () => ({
				url: '/payme/cards/',
				method: 'GET'
			}),
			providesTags: ['cards']
		}),
		postNewCard: builder.mutation<any, Partial<cardType> >({
			query: (data) => ({
				url: `/payme/card-add/`,
				method: 'POST',
				body: data
			}),
			invalidatesTags: ['cards']
		}),
		verifyNewCard: builder.mutation<cardType, {"card_id": number, "code": string} >({
			query: (data) => ({
				url: `/payme/card-verify/`,
				method: 'POST',
				body: data
			}),
			invalidatesTags: ['cards']
		}),
		getPromocodeInfo: builder.mutation<promoType | promoError, {promo_code: string} >({
			query: (data) => ({
				url: `/promo-codes/get-promo-code-info/`,
				method: 'POST',
				body: data
			}),
			invalidatesTags: ['promo']
		}),
	}),
});

export const {
	useGetUserInfoQuery,
	useGetUserAddressesQuery,
	useUpdateUserAddressMutation,
	useAddUserAddressMutation,
	useGetUserCardsQuery,
	useGetPromocodeInfoMutation,
	usePostNewCardMutation,
	useVerifyNewCardMutation,
} = UserApi;