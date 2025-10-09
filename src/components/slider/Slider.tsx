'use client'

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RestaurantItem from "../home/RestaurantItem";
import {institutionType} from "@/src/types";
import {useTranslations} from "next-intl";

const IMG_HEIGHT = 200;

interface Props {
	institutions: institutionType[];
}

const Slider = ({institutions}: Props) => {
	const t = useTranslations('home');
	const [sliderRef, instanceRef] = useKeenSlider(
		{
			slideChanged() {
				console.log("slide changed");
			},
			drag: false,
			slides: {
				perView: 4,
				spacing: 24,
			},
			breakpoints: {
				"(max-width: 1440px)": {
					slides: {
						perView: 3,
						spacing: 16,
					},
				},
				"(max-width: 1024px)": {
					slides: {
						perView: 2,
						spacing: 16,
					},
				},
				"(max-width: 800px)": {
					slides: {
						perView: 1,
						spacing: 16,
					},
				},
			},
		},
	);

	const handleNext = () => {
		const slider = instanceRef.current;
		if (!slider) return;



		slider.next();
	};

	const handlePrev = () => {
		const slider = instanceRef.current;
		if (!slider) return;

		slider.prev();
	};


	return (
		<div className=" max-md:hidden">
			<h2 className="home-title mb-1 ">{t('offers')} </h2>
			<div className={'relative'}>
				<div ref={sliderRef} className="keen-slider max-h-[350px]">
					{institutions?.filter(i => typeof i?.rating === "number" && i.rating >= 4.7).map((institution :institutionType) => (
						<div key={institution.id} className="keen-slider__slide cursor-pointer">
							<RestaurantItem institution={institution} />
						</div>
					))}
				</div>
				<div
					className="w-full"
				>
					<button style={{ top: IMG_HEIGHT / 2 - 20 }} onClick={handlePrev} className="absolute -left-9 p-4 rounded-4xl shadow-2xl bg-white hover:bg-gray-100">
						<ArrowLeft />
					</button>
					<button style={{ top: IMG_HEIGHT / 2 - 20 }} onClick={handleNext} className="absolute -right-9 p-4 rounded-4xl shadow-2xl bg-white hover:bg-gray-100">
						<ArrowRight />
					</button>
				</div>
			</div>
		</div>
	);
};

export default Slider;
