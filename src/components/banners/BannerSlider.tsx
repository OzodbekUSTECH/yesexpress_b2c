'use client';

import { bannerType } from '@/src/types';
import dynamic from 'next/dynamic';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

// Dynamically import Banner (a Server Component)
const Banner = dynamic(() => import('./banner'), {
	ssr: true,
	loading: () => <div style={{ height: 200 }}>Loading...</div>,
});

interface BannerSliderProps {
	banners: bannerType[];
}

const BannerSlider = ({ banners }: BannerSliderProps) => {
	return (
		<Swiper
			modules={[Autoplay]}
			spaceBetween={16}
			loop
			autoplay={{
				delay: 3000,
				disableOnInteraction: false,
			}}
			breakpoints={{
				0: {
					slidesPerView: 1,
				},
				600: {
					slidesPerView: 2,
				},
				900: {
					slidesPerView: 3,
				},
				1200: {
					slidesPerView: 4,
				},
			}}
		>
			{banners.map((banner) => (
				<SwiperSlide key={banner.title_ru}>
					<Banner banner={banner} />
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default BannerSlider;
