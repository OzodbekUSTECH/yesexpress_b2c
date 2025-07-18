import InstitutionPageClient from "./InstitutionPageClient";
import {categoryType, cookieToken, institutionType} from "@/src/types";
import {getTokenFromCookie} from "@/src/helpers/getTokenFromCookies";

export default async function InstitutionPagePage({
													  params,
												  }: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const {auth, data: userData}: cookieToken = await getTokenFromCookie();
	const endpointWithLocation = `/institutions/${slug}/?lat=${userData?.address?.latitude}&long=${userData?.address?.longitude}`;

	const res = await fetch(auth ? process.env.WEB_APP_URL + endpointWithLocation : `${process.env.WEB_APP_URL}/institutions/${slug}/?lat=39.6751743244909&long=66.9513492982867`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${userData?.token}`
		} : {}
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

