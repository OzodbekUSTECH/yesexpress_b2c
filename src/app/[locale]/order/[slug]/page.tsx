"use client"

'use client';

import {
	Box,
	Card,
	CardContent,
	CardHeader,
	Typography,
	CircularProgress,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { GeolocationControl, Placemark, YMaps, Map } from '@pbe/react-yandex-maps';
import { orderType } from '@/src/types';
import {useSelector} from "react-redux";
import {RootState} from "@/src/lib/store/store";

const statuses = {
	created: 'Создано',
	pending: 'Ожидание оплаты',
	accepted: 'Принято',
	ready: 'Приготовлено',
	shipped: 'Доставляется',
	rejected: 'Отменено',
	closed: 'Выполнено'
};

const paymet_methods = {
	cash: 'Наличные',
	payme: 'Payme',
};


const Order = () => {
	const { slug } = useParams() as { slug: string };
	const [order, setOrder] = useState<orderType | null>(null);
	const [loading, setLoading] = useState(true);
	const {token} = useSelector((state: RootState) => state.user);

	useEffect(() => {
		const fetchOrder = async () => {
			try {

				const res = await fetch(`https://api.yesexpress.uz/api/orders/${slug}/`, {
					headers: token ? { Authorization: `Token ${token}` } : {},
				});
				const data = await res.json();
				setOrder(data);
			} catch (error) {
				console.error('Failed to fetch order:', error);
			} finally {
				setLoading(false);
			}
		};

		if (slug) fetchOrder();
	}, [slug, token]);

	if (loading) {
		return (
			<Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
				<CircularProgress />
			</Box>
		);
	}

	if (!order) {
		return (
			<Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
				<Typography variant="h6" color="error">
					Ошибка загрузки заказа
				</Typography>
			</Box>
		);
	}

	return (
		<Box sx={{ display: 'flex', justifyContent: 'center', pt: { xs: 8, lg: 15 }, px: {xs: 2, lg: 20} }}>
			<Box sx={{ display: 'flex', flexDirection: {xs: 'column', lg: 'row'}, gap: 4, maxWidth: '1040px', width: '100%' }}>
				<Card sx={{ p: {lg:2, xs:1}, flex: 1 }}>
					<CardHeader
						title={`Заказ #${slug}`}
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
										Number(order.address_coordinates?.latitude),
										Number(order.address_coordinates?.longitude),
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

									/>
								)}
								{order?.institution?.branch?.address && (
									<Placemark
										geometry={[
											order.institution.branch.address.latitude,
											order.institution.branch.address.longitude,
										]}

									/>
								)}
							</Map>
						</YMaps>
					</CardContent>
				</Card>

				<Card sx={{ p: 2, flex: 1, maxWidth:{xs: '100%', lg: '30%'} }}>
					<CardHeader
						title="Детали заказа"
						titleTypographyProps={{ fontWeight: 'bold' }}
					/>
					<CardContent>
						<Typography fontSize={18} fontWeight={'500'}>
							Cтатус: {statuses[order.status as keyof typeof statuses] ?? 'Неизвестно'}
						</Typography>
						<Typography fontSize={18} fontWeight={'500'}>
							Время доставки: {order?.institution?.min_delivery_time} - {order?.institution?.max_delivery_time} мин
						</Typography>
						<Typography fontSize={18} fontWeight={'500'}>
							Способ оплаты: {paymet_methods[order.payment_method as keyof typeof paymet_methods] ?? 'Неизвестно'}
						</Typography>
						<Typography fontSize={18} fontWeight={'500'}>
							Cумма оплаты: {order.total_sum} сум
						</Typography>
					</CardContent>
				</Card>
			</Box>
		</Box>
	);
};

export default Order;
