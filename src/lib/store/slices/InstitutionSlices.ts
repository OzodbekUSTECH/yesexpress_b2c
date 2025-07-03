import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {institutionCategory, institutionType} from "@/src/types";
import {getTokenFromLocalStorage} from "@/src/helpers/getTokenFromLocalStorage";

export const InstitutionsApi = createApi({
	reducerPath: 'institutionsApi',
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
	tagTypes: ['institutions', 'categories'],
	endpoints: (builder) => ({
		getInstitutions: builder.query<any, Record<string, string | number>>({
			query: (params) => ({
				url: '/institutions/',
				method: 'GET',
				params,
			}),
			providesTags: ['institutions'],
		}),
		getInstitutionCategory: builder.query<institutionCategory[], void>({
			query: () => ({
				url: '/categories/',
				method: 'GET',
			}),
			providesTags: ['categories']
		}),
	}),
});

export const {
	useGetInstitutionsQuery,
	useGetInstitutionCategoryQuery
} = InstitutionsApi;