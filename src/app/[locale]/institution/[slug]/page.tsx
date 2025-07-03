import InstitutionPageClient from "./InstitutionPageClient";
import { categoryType, institutionType } from "@/src/types";

export default async function InstitutionPagePage({
													  params,
												  }: {
	params: Promise<{ slug: string }>; // ✅ explicitly typed as Promise
}) {
	const { slug } = await params;

	const res = await fetch(`${process.env.WEB_APP_URL}/institutions/${slug}/`, {
		cache: "no-store",
	});
	const institution: institutionType = await res.json();

	const productsByCategory: Record<string, categoryType> = {};

	for (const category of institution.category_set) {
		const productRes = await fetch(
			`${process.env.WEB_APP_URL}/product-categories/${category.id}/`,
			{ cache: "no-store" }
		);
		productsByCategory[category.id] = await productRes.json(); // ✅ single category
	}

	return (
		<InstitutionPageClient
			institution={institution}
			categories={institution.category_set}
			productsByCategory={productsByCategory}
		/>
	);
}

