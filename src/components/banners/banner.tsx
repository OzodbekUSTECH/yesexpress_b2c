'use client';

import { useLocale } from 'next-intl';
import Image from 'next/image';
import { bannerType } from '@/src/types';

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
			priority={true}
			src={imageSrc}
			alt={`banner-${locale}`}
			width={1200}
			height={500}
			sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
			style={{height: '200px', width:'auto', borderRadius: '10px' }}
		/>
	);
};

export default Banner;
