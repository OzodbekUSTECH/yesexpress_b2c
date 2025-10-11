"use client"


import {
	Avatar,
	Box,
	Card,
	CardContent,
	CardHeader,
	Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { GeolocationControl, Placemark, YMaps, Map } from '@pbe/react-yandex-maps';
import { orderType } from '@/src/types';
import {useSelector} from "react-redux";
import {RootState} from "@/src/lib/store/store";
import {useLocale, useTranslations} from "next-intl";
import {formatNumberWithSpaces} from "@/src/helpers/formatNumberWithSpaces";


const Order = () => {
	const { slug } = useParams() as { slug: string };
	const [order, setOrder] = useState<orderType | null>(null);
	const {token} = useSelector((state: RootState) => state.user);
	const t = useTranslations('order')
	const locale = useLocale();

	useEffect(() => {
		const fetchOrder = async () => {
			try {

				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/orders/${slug}/`, {
					headers: token ? { Authorization: `Token ${token}` } : {},
				});
				const data = await res.json();
				setOrder(data);
			} catch (error) {
				console.error('Failed to fetch orders:', error);
			} finally {
			}
		};

		if (slug) fetchOrder();
	}, [slug, token]);

	const getLocalizedName = (product: any) => {
		const fallback = product.name_ru;
		return (
			(locale === 'en' && product.name_en) ||
			(locale === 'uz' && product.name_uz) ||
			fallback
		);
	};

	return (
		<>
			<Box sx={{ display: 'flex', alignItems: 'center', flexDirection:'column',  pt: { xs: 8, lg: 15 }, px: {xs: 2, lg: 20} } }>
				<Box sx={{ display: 'flex', flexDirection: {xs: 'column', lg: 'row'}, gap: 4, maxWidth: '1040px', width: '100%' }}>
					<Card sx={{ p: {lg:2, xs:1}, flex: 1 }}>
						<CardHeader
							title={`${t('title')}${slug}`}
							titleTypographyProps={{ fontWeight: 'bold' }}
						/>
						<CardContent>
							<YMaps
								query={{
									apikey: '98dc8251-27bd-41ea-bf87-f134de6369d1',
									lang: 'ru_RU',
									load: 'package.full',
								}}
							>
								<Map
									defaultState={{
										center: [
											Number(order?.address_coordinates?.latitude),
											Number(order?.address_coordinates?.longitude),
										],
										zoom: 11,
									}}
									width="100%"
									height="400px"
									modules={['multiRouter.MultiRoute']}
								>
									<GeolocationControl options={{ float: 'left' }} />
									{order?.address_coordinates && (
										<Placemark
											geometry={[
												order.address_coordinates.latitude,
												order.address_coordinates.longitude,
											]}
											options={{
												iconLayout: "default#image",              // enable custom image
												iconImageHref: "/user.png",  // path to your image
												iconImageSize: [40, 40],                  // size of the icon [width, height]
												iconImageOffset: [-20, -20],              // offsets so the image is centered
											}}
										/>
									)}
									{order?.institution?.branch?.address && (
										<Placemark
											geometry={[
												Number(order?.institution?.branch?.address?.latitude),
												Number(order?.institution?.branch?.address?.longitude),
											]}
											options={{
												iconLayout: "default#image",              // enable custom image
												iconImageHref: "/restaurant.png",  // path to your image
												iconImageSize: [40, 40],                  // size of the icon [width, height]
												iconImageOffset: [-20, -20],              // offsets so the image is centered
											}}
										/>
									)}
								</Map>
							</YMaps>
						</CardContent>
					</Card>

					<Card sx={{ p: 2, flex: 1, maxWidth:{xs: '100%', lg: '30%'} }}>
						<CardHeader
							title={t('details')}
							titleTypographyProps={{ fontWeight: 'bold' }}
						/>
						<CardContent>
							<Typography fontSize={18} fontWeight={'500'}>
								{t('status')}: {t(`status_${order?.status}`) ?? t('unknown')}
							</Typography>
							<Typography fontSize={18} fontWeight={'500'}>
								{t('deliveryTime')}: {order?.institution?.min_delivery_time} - {order?.institution?.max_delivery_time} {t('time')}
							</Typography>
							<Typography fontSize={18} fontWeight={'500'}>
								{t('paymentMethod')}: {t(`method_${order?.payment_method}`) ?? t('unknown')}
							</Typography>
							<Typography fontSize={18} fontWeight={'500'}>
								{t('totalAmount')}: {order?.total_sum} {t('currency')}
							</Typography>
						</CardContent>
					</Card>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: {xs: 'column', lg: 'row'}, gap: 4, maxWidth: '1040px', width: '100%', my:4 }}>
					<Card sx={{ p:1, flex: 1 }}>
						{order && order.products.map((item) => (
							<Box
								key={item.id}
								display="flex"
								alignItems="center"
								justifyContent="space-between"
								gap={1}

							>
								<Avatar
									src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${item.image}` || ''}
									variant="rounded"
									sx={{ width: {xs: 56, lg: 96}, height: {xs: 56, lg: 96}, mr: {xs: 1, lg: 2}, borderRadius:'16px' }}
								/>
								<Box flexGrow={1}>
									<Typography sx={{ maxWidth: '50%', fontWeight: 500 }}>
										{getLocalizedName(item)}
									</Typography>
									<Typography variant="body2" color="text.secondary">
										{formatNumberWithSpaces(item.amount)} {t('currency')}
									</Typography>
									<Typography variant="body2" color="text.secondary">
										{formatNumberWithSpaces(item.count)} шт.
									</Typography>
								</Box>

							</Box>
						))}
					</Card>

				</Box>
			</Box>
		</>
	);
};

export default Order;
