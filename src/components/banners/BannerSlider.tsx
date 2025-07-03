// src/components/banners/BannerSlider.tsx
'use client';

import { bannerType } from '@/src/types';
import dynamic from 'next/dynamic';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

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
			spaceBetween={20}
			slidesPerView={3}
			autoplay={{
				delay: 10,
			}}
			loop={true}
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
