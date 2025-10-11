import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {institutionCategory} from "@/src/types";
import {getTokenFromLocalStorage} from "@/src/helpers/getTokenFromLocalStorage";

export const InstitutionsApi = createApi({
	reducerPath: 'institutionsApi',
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
	tagTypes: ['institutions', 'categories', 'delivery', 'search'],
	endpoints: (builder) => ({
		getInstitutions: builder.query<any, Record<string, string | number>>({
			query: (params) => ({
				url: '/institutions/',
				method: 'GET',
				params,
			}),
			providesTags: ['institutions'],
		}),
		getInstitutionDetail: builder.query<any, {id:number, params: object}>({
			query: ({id, params}) => ({
				url: `/institutions/${id}/`,
				method: 'GET',
				params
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
		getDeliveryPrice: builder.query<any, {institution:number, address: number | undefined}>({
			query: (params) => ({
				url: `/courier/delivering-price`,
				method: 'GET',
				params
			}),
			providesTags: ['delivery'],
		}),
		search: builder.query<any, object>({
			query: (params) => ({
				url: `/search/`,
				method: 'GET',
				params
			}),
			providesTags: ['search'],
		}),
	}),
});

export const {
	useGetInstitutionsQuery,
	useGetInstitutionCategoryQuery,
	useGetInstitutionDetailQuery,
	useGetDeliveryPriceQuery,
	useLazySearchQuery
} = InstitutionsApi;