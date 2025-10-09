import {cookieToken, institutionType} from "@/src/types";
import {getTokenFromCookie} from "@/src/helpers/getTokenFromCookies";
import {Avatar, Box, Container, Typography} from "@mui/material";
import {getTranslations} from "next-intl/server";
import RestaurantCart from "@/src/components/restaurant/desktop/RestaurantCart";
import {IoIosArrowForward} from "react-icons/io";
import Link from "next/link";

interface PageProps {
	searchParams: Promise<{ search?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
	const {search} = await searchParams ?? '';

	const { auth, data: userData }: cookieToken = await getTokenFromCookie();
	const endpointWithLocation = `/search/?search=${search}&lat=${userData?.address?.latitude}&long=${userData?.address?.longitude}`;
	const t = await getTranslations('order');

	const res = await fetch(
		auth
			? `${process.env.WEB_APP_URL}${endpointWithLocation}`
			: `${process.env.WEB_APP_URL}/search/?search=${search}&lat=39.6751743244909&long=66.9513492982867`,
		{
			method: 'GET',
			headers: auth
				? {
					Authorization: `Token ${userData?.token}`,
				}
				: {},
		}
	);

	const searchResult: institutionType[] = await res.json();

	return (
		<Box sx={{mt:'100px'}}>
			<Container>
				<Box>
					{
						searchResult && searchResult.map(item =>
							<Box
								key={item.id}
								sx={{
									display:'flex',
									flexDirection:'column',
									gap:2,
									mb:3
							}}>
								<Link href={`/institution/${item.id}`}>
									<Box
										sx={{
											display:'flex',
											gap:1,
											alignItems:'center',
											cursor:'pointer'
										}}>
										<Avatar variant={'rounded'} sx={{width:'96px', height:'96px'}} src={item.logo}/>
										<Box>
											<Typography fontWeight={'600'} fontSize={24}>{item.name}</Typography>
											<Typography>{item?.min_delivery_time} - {item?.max_delivery_time} {t('time')}</Typography>
										</Box>
										<IoIosArrowForward size={24} />
									</Box>
								</Link>
								<Box sx={{
									display: 'grid',
									gap: 2, // 2 * 8 = 16px = Tailwind's gap-4
									gridTemplateColumns: {
										xs: 'repeat(1, 1fr)',
										sm: 'repeat(2, 1fr)',
										md: 'repeat(3, 1fr)',
										xl: 'repeat(4, 1fr)'
									}
								}}>
									{item?.product_set?.map(product => <RestaurantCart product={product} institutionId={item.id} key={product.id}/>)}
								</Box>
							</Box>
						)
					}
				</Box>
			</Container>
		</Box>
	);
};
