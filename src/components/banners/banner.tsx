'use client';

import { useLocale } from 'next-intl';

import { bannerType } from '@/src/types';
import Image from 'next/image'

interface BannerProps {
	banner: bannerType;
}

const Banner = ({ banner }: BannerProps) => {
	const locale = useLocale();

	let imageSrc = banner.img_en;
	if (locale === 'ru') imageSrc = banner.img_ru;
	else if (locale === 'uz') imageSrc = banner.img_uz;

	return (
		<Image
			src={imageSrc}
			alt={`banner-${locale}`}
			width={1200}
			height={200}
			className={'w-auto rounded-xl'}
		/>
	);
};

export default Banner;
