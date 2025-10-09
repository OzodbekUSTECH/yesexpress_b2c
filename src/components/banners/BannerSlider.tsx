'use client';

import React, { useState } from 'react';
import {bannerType, institutionType} from '@/src/types';
import dynamic from 'next/dynamic';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

import {
	Drawer,
	Typography,
	Box,
} from '@mui/material';
import {useLocale} from "next-intl";
import RestaurantItem from "@/src/components/home/RestaurantItem";

// Dynamically import Banner (Server Component)
const Banner = dynamic(() => import('./banner'), {
	ssr: true,
	loading: () => <div style={{ height: 200 }}>Loading...</div>,
});

interface BannerSliderProps {
	banners: bannerType[];
}

const BannerSlider = ({ banners }: BannerSliderProps) => {
	const [open, setOpen] = useState(false);
	const [selectedBanner, setSelectedBanner] = useState<any>({});
	const locale = useLocale()

	const getLocalizedTitle = (option: bannerType) => {
		const fallback = option.title_ru;
		return (
			(locale === 'en' && option.title_en) ||
			(locale === 'uz' && option.title_uz) ||
			fallback
		);
	};

	const handleBannerClick = (banner: bannerType) => {
		if (banner.institutions && banner.institutions.length > 0) {
			setSelectedBanner(banner);
			setOpen(true);
		}
	};

	const handleClose = () => {
		setOpen(false);
		setSelectedBanner({});
	};

	return (
		<>
			<Swiper
				modules={[Autoplay]}
				spaceBetween={16}
				loop
				autoplay={{
					delay: 3000,
					disableOnInteraction: false,
				}}
				breakpoints={{
					0: { slidesPerView: 1 },
					600: { slidesPerView: 2 },
					900: { slidesPerView: 3 },
					1200: { slidesPerView: 4 },
				}}
			>
				{banners.map((banner) => (
					<SwiperSlide key={banner.title_ru}>
						<div onClick={() => handleBannerClick(banner)}>
							<Banner banner={banner} />
						</div>
					</SwiperSlide>
				))}
			</Swiper>

			{/* Drawer */}
			<Drawer
				anchor="right"
				PaperProps={{
					lg: { width: '100vw', height: '100vh' },
					sx: { width: '350px' }
				}}
				open={open}
				onClose={handleClose}
			>
				<Box sx={{ p: 2 }}>
					<Typography variant="h6" gutterBottom>
						{getLocalizedTitle(selectedBanner)}
					</Typography>
					<Box sx={{
						display: "flex",
						flexDirection: "column",
						gap: 1
					}}>
						{selectedBanner.institutions?.map((institution: institutionType) => (
							<RestaurantItem key={institution.id} institution={institution} />
						))}
					</Box>
				</Box>
			</Drawer>
		</>
	);
};

export default BannerSlider;
