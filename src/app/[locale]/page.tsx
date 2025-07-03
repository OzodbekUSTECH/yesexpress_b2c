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
	const { auth, token }: cookieToken = await getTokenFromCookie();
	const data = await fetch(`${process.env.WEB_APP_URL}/institutions/?lat=39.6751743244909&long=66.9513492982867`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${token}`
		} : {}
	})
	const institutions = await data.json()

	const bannersData = await fetch(`${process.env.WEB_APP_URL}/banner/`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${token}`
		} : {}
	})

	const banners = await bannersData.json();

	const storiesData = await fetch(`${process.env.WEB_APP_URL}/stories/stories-list/`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${token}`
		} : {}
	})

	const stories = await storiesData.json();

	return (
		<Suspense fallback={null}>
			<main className="mt-30">
				<div className="container mx-auto px-8 space-y-4">
					<StoryBar stories={stories}/>
					<BannerSlider banners={banners.results}/>
					<h2 className="home-title">Предложения: </h2>
					<Slider institutions={institutions.results}/>
					<InstitutionsSection/>
				</div>
			</main>
		</Suspense>
	);
}
