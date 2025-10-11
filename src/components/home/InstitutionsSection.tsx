'use client'

import React, {useEffect, useState} from 'react';
import FilterPanel from "@/src/components/home/FilterPanel";
import {institutionType} from "@/src/types";
import RestaurantItem from "@/src/components/home/RestaurantItem";
import {useGetInstitutionCategoryQuery} from "@/src/lib/store/slices/InstitutionSlices";
import {useTranslations} from "next-intl";

const InstitutionsSection = ({ lat, long, token }: { lat: number | string, long: number | string, token?: string }) => {
	const [activeCategory, setActiveCategory] = useState<number>(0)
	const [institutions, setInstitutions] = useState<institutionType[]>([])
	const [loading, setLoading] = useState(false)

	const t = useTranslations('home');
	const {data: instCategories} = useGetInstitutionCategoryQuery()

	// функция загрузки заведений
	const fetchInstitutions = async (categoryId?: number) => {
		setLoading(true)
		try {
			const url = new URL(`${process.env.NEXT_PUBLIC_API_BASE_URL}/restaurants/`)
			url.searchParams.append("lat", lat.toString())
			url.searchParams.append("long", long.toString())
			if (categoryId && categoryId !== 0) {
				url.searchParams.append("category", categoryId.toString())
			}

			const res = await fetch(url.toString(), {
				method: "GET",
				headers: token ? { "Authorization": `Token ${token}` } : {}
			})

			const data = await res.json()
			setInstitutions(data.results || [])
		} catch (e) {
			console.error("Ошибка загрузки заведений", e)
		} finally {
			setLoading(false)
		}
	}

	// загружаем заведения при изменении activeCategory
	useEffect(() => {
		fetchInstitutions(activeCategory)
	}, [activeCategory])

	return (
		<>
			<FilterPanel
				activeCategory={activeCategory}
				setActiveCategory={setActiveCategory}
				categories={instCategories}
			/>
			<div className="my-10 space-y-4">
				<h2 className="home-title">{t('restaurants')}</h2>
				{loading ? (
					<p>{t('loading')}</p>
				) : (
					<div className="home-restaurants">
						{institutions?.map((institution: institutionType) => (
							<RestaurantItem key={institution.id} institution={institution} />
						))}
					</div>
				)}
			</div>
		</>
	);
};

export default InstitutionsSection;
