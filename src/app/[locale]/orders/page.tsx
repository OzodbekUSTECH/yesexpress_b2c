import React from 'react';
import {Avatar, Box, Container, Typography} from "@mui/material";
import {cookieToken, orderType} from "@/src/types";
import {getTokenFromCookie} from "@/src/helpers/getTokenFromCookies";
import {formatNumberWithSpaces} from "@/src/helpers/formatNumberWithSpaces";
import Link from "next/link";

const statuses = {
	created: 'Создано',
	pending: 'Ожидание оплаты',
	accepted: 'Принято',
	ready: 'Приготовлено',
	shipped: 'Доставляется',
	rejected: 'Отменено',
	closed: 'Выполнено'
};

const  OrdersPage = async ()  => {
	const {auth, data: userData}: cookieToken = await getTokenFromCookie();
	const data = await fetch(`${process.env.WEB_APP_URL}/orders/`, {
		method: "GET",
		headers: auth ? {
			'Authorization': `Token ${userData?.token}`
		} : {}
	})
	const orders: orderType[] = await data.json()
	return (
		<Container>
			<Box sx={{
				display: 'flex',
				flexDirection: 'column',
				gap:2
			}}>
				{orders.map((order) =>
					<Link href={`orders/${order.id}`}  key={order.id}>
						<Box sx={{
							display: 'flex',
							justifyContent: 'space-between',
							p:1
						}}>
							<Box sx={{
								display: 'flex',
								alignItems: 'start',
								gap:1
							}}>
								<Avatar src={order.item_groups[0].institution_logo} variant={'rounded'} sx={{width: {sx:'56px', md:'64px'}, height:{sx:'56px', md:'64px'}}} />
								<Box sx={{
									display: 'flex',
									flexDirection: 'column',
									gap:1
								}}>
									<Typography fontSize={{xs:14, md:18}} fontWeight="500">{order.item_groups[0].institution_name}</Typography>
									<Typography fontSize={{xs:12, md:16}} fontWeight="400" >#{order.id} {statuses[order?.status as keyof typeof statuses] ?? 'Неизвестно'}</Typography>
								</Box>
							</Box>
							<Box sx={{
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'end',
								gap:1
							}}>
								<Typography fontSize={{xs:14, md:18}} fontWeight="500">{formatNumberWithSpaces(order.total_sum)}</Typography>
								<Typography fontSize={{xs:12, md:16}} fontWeight="400">{order.created_at.slice(11, 16)} {order.created_at.slice(0, 10)}</Typography>
							</Box>
						</Box>
					</Link>
				)}
			</Box>
		</Container>
	);
};

export default OrdersPage;