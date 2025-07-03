import InstitutionPageClient from "./InstitutionPageClient";
import {categoryType, institutionType} from "@/src/types";

export default async function InstitutionPagePage({
	  params,
  }: {
	params: { slug: string };
}) {
	const { slug } = await params;

	const res = await fetch(`${process.env.WEB_APP_URL}/institutions/${slug}/`, {
		cache: "no-store",
	});
	const institution: institutionType = await res.json();

	const productsByCategory: Record<string, categoryType[]> = {};
	for (const category of institution.category_set) {
		// Fetch products per category if API provides
		const productRes = await fetch(
			`${process.env.WEB_APP_URL}/product-categories/${category.id}/`,
			{ cache: "no-store" }
		);
		const products = await productRes.json();
		productsByCategory[category.id] = products;
	}

	console.log(institution)

	return (
		<InstitutionPageClient
			institution={institution}
			categories={institution.category_set}
			productsByCategory={productsByCategory}
		/>
	);
}
