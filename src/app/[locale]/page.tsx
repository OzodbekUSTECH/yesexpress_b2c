import type {Metadata} from "next";
import Slider from "@/src/components/slider/Slider";

import "keen-slider/keen-slider.min.css";
import FilterPanel from "@/src/components/home/FilterPanel";
import RestaurantItem from "@/src/components/home/RestaurantItem";
import {cookieToken, institutionType} from "@/src/types";
import {Suspense} from "react";
import {getTokenFromCookie} from "@/src/helpers/getTokenFromCookies";

export const metadata: Metadata = {
	title: "Yes Express!",
	description: "Закажите еду быстро и вкусно!",
};



export default async function Home() {
	const data = await fetch(`${process.env.WEB_APP_URL}/institutions/?address=348&lat=39.6751743244909&long=66.9513492982867`)
	const institutions = await data.json()
	const { auth }: cookieToken = await getTokenFromCookie();
	return (
		<Suspense fallback={null}>
			<main className="mt-30">
				<div className="container mx-auto px-8 space-y-4">
					{/*{!auth && (*/}
					{/*	<>*/}
					{/*		<h2 className="home-title">Вы заказывали: </h2>*/}
					{/*		<Slider />*/}
					{/*	</>*/}
					{/*)}*/}
					<FilterPanel />
					<h2 className="home-title">Предложения: </h2>
					<Slider institutions={institutions.results}/>
					<div className="my-10 space-y-4">
						<h2 className="home-title">Рестораны</h2>
						<div className="home-restaurants">
							{institutions.results.map((institution: institutionType) => (
								<RestaurantItem key={institution.id} institution={institution} />
							))}
						</div>
					</div>
				</div>
			</main>
		</Suspense>
	);
}
