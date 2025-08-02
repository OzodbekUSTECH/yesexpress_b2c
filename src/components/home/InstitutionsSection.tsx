'use client'

import React, {useState} from 'react';
import FilterPanel from "@/src/components/home/FilterPanel";
import {institutionType} from "@/src/types";
import RestaurantItem from "@/src/components/home/RestaurantItem";
import {useGetInstitutionsQuery, useGetInstitutionCategoryQuery} from "@/src/lib/store/slices/InstitutionSlices";
import {removeEmptyKeys} from "@/src/helpers/removeEmptyKeys";
import {useTranslations} from "next-intl";

const InstitutionsSection = () => {
	const [activeCategory, setActiveCategory] = useState<number>(0)
	const t = useTranslations('home');

	const {data: institutions} = useGetInstitutionsQuery(
		removeEmptyKeys({
			lat:'39.6751743244909',
			long:'66.9513492982867',
			category: activeCategory,
		})
	)
	const {data: instCategories} = useGetInstitutionCategoryQuery()

	const filteredInstitutions = institutions?.results?.filter((institution :institutionType) => activeCategory ? institution.category.id === activeCategory : institution)

	console.log(filteredInstitutions)
	return (
		<>
			<FilterPanel activeCategory={activeCategory} setActiveCategory={setActiveCategory} categories={instCategories} />
			<div className="my-10 space-y-4">
				<h2 className="home-title">{t('restaurants')}</h2>
				<div className="home-restaurants">
					{filteredInstitutions?.map((institution: institutionType) => (
						<RestaurantItem key={institution.id} institution={institution} />
					))}
				</div>
			</div>
		</>
	);
};

export default InstitutionsSection;