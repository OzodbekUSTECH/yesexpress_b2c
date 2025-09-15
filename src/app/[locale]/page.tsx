import type {Metadata} from "next";
import Slider from "@/src/components/slider/Slider";

import "keen-slider/keen-slider.min.css";
import {cookieToken} from "@/src/types";
import {Suspense} from "react";
import {getTokenFromCookie} from "@/src/helpers/getTokenFromCookies";
import BannerSlider from "@/src/components/banners/BannerSlider";
import StoryBar from "@/src/components/stories/StoryBar";
import InstitutionsSection from "@/src/components/home/InstitutionsSection";

export const metadata: Metadata = {
	title: "Yes Express!",
	description: "Закажите еду быстро и вкусно!",

};

export default async function Home() {
	const {auth, data: userData}: cookieToken = await getTokenFromCookie();
	const endpointWithLocation = `/institutions/?lat=${userData?.address?.latitude}&long=${userData?.address?.longitude}`;
	const data = await fetch(auth ? process.env.WEB_APP_URL + endpointWithLocation : `${process.env.WEB_APP_URL}/restaurants/?lat=39.6751743244909&long=66.9513492982867`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${userData?.token}`
		} : {}
	})
	const institutions = await data.json()

	const bannersData = await fetch(`${process.env.WEB_APP_URL}/banner/`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${userData?.token}`
		} : {}
	})

	const banners = await bannersData.json();

	const storiesData = await fetch(`${process.env.WEB_APP_URL}/stories/stories-list/`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${userData?.token}`
		} : {}
	})

	const stories = await storiesData.json();

	return (
		<Suspense fallback={null}>
			<main className="mt-30">
				<div className="container mx-auto px-8 space-y-4 max-md:px-2">
					<StoryBar stories={stories}/>
					<BannerSlider banners={banners.results}/>
					<Slider institutions={institutions.results}/>
					<InstitutionsSection
						lat={userData?.address?.latitude || 39.6751743244909}
						long={userData?.address?.longitude || 66.9513492982867}
						token={userData?.token}
					/>

				</div>
			</main>
		</Suspense>
	);
}
