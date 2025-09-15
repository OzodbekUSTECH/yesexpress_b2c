"use client";

import React from 'react';
import {Box, Button, Container, Divider, Typography} from "@mui/material";
import {SiAppstore, SiGoogleplay} from "react-icons/si";
import Link from "next/link";
import {useTranslations} from "next-intl";

const Footer = () => {
	const t = useTranslations('footer');

	return (
		<Box component={'footer'} bgcolor={'#eee'} py={2}>
			<Container >
				<Box sx={{
					display: 'flex',
					justifyContent: 'space-between',
					flexDirection: {
						md: 'row',
						xs: 'column',
					},
					gap:2,
					pb:2
				}}>
					<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap:1,
						width: 'fit-content',
					}}>
						<Typography fontSize={20} fontWeight='600'>
							{t('phone')}
						</Typography>
						<a href={'https://app.yesexpress.uz/'}>
							<Button
								variant={'outlined'}
								sx={{
									p:2,
								}} startIcon={<SiAppstore />}> App Store</Button>
						</a>
						<a href={'https://app.yesexpress.uz/'}>
							<Button
								variant={'outlined'}
								sx={{
									p:2,
								}} startIcon={<SiGoogleplay />}> Google Play</Button>
						</a>
					</Box>
					<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap:1,
						width: 'fit-content',
					}}>
						<Typography fontSize={20} fontWeight='600'>
							{t('about')}
						</Typography>
						<Typography>{t('agreement')}</Typography>
						<Typography><a href={'tel:888-222-555'}>{t('partner')}</a></Typography>
						<Typography><a href={'tel:888-222-555'}>{t('courier')}</a></Typography>
					</Box>
					<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap:1,
						width: 'fit-content',
					}}>
						<Typography fontSize={20} fontWeight='600'>
							{t('contacts')}
						</Typography>
						<Typography><a href={'tel:888-222-555'}>888-222-555</a></Typography>
						<Typography><a href={'tel:888-222-555'}>888-222-555</a></Typography>
						<Link target="_blank" href={'http://instagram.com/yes_express_uz/'}><Typography>Instagram</Typography></Link>
						{/*<Typography>Facebook</Typography>*/}
					</Box>
				</Box>

			</Container>

			<Divider />

			<Container sx={{pt:2}}>
				<Typography color="gray" fontWeight="500">{t('comp')} &quot;YESEXPRESS&quot;</Typography>
			</Container>
		</Box>
	);
};

export default Footer;