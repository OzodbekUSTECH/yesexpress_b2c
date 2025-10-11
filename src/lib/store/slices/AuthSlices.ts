import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const AuthApi = createApi({
	reducerPath: 'AuthApi',
	baseQuery: fetchBaseQuery({
		baseUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/`,

	}),
	tagTypes: ['auth'],
	endpoints: (builder) => ({
		getVerificationCode: builder.mutation({
			query: (data) => ({
				url: '/users/get_verification_code/',
				body: data,
				method: 'POST'
			}),
			invalidatesTags: ['auth']
		}),
		verifyUser: builder.mutation({
			query: (data) => ({
				url: '/users/verify/',
				body: data,
				method: 'POST'
			}),
			invalidatesTags: ['auth']
		}),
	}),
});

export const {
	useGetVerificationCodeMutation,
	useVerifyUserMutation
} = AuthApi;