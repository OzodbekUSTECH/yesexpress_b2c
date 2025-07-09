import React from 'react';
import {Box, Button, Container, Divider, Typography} from "@mui/material";
import {SiAppstore, SiGoogleplay} from "react-icons/si";

const Footer = () => {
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
							Мы в вашем телефоне!
						</Typography>
						<Button
							variant={'outlined'}
							sx={{
							p:2,
						}} startIcon={<SiAppstore />}> App Store</Button>
						<Button
							variant={'outlined'}
							sx={{
							p:2,
						}} startIcon={<SiGoogleplay />}> Google Play</Button>
					</Box>
					<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap:1,
						width: 'fit-content',
					}}>
						<Typography fontSize={20} fontWeight='600'>
							О компании
						</Typography>
						<Typography>Пользовательское соглашение</Typography>
						<Typography>Контакты</Typography>
						<Typography>Стать партнером</Typography>
						<Typography>Стать Курьером</Typography>
						<Typography>Еда для бизнеса</Typography>
					</Box>
					<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap:1,
						width: 'fit-content',
					}}>
						<Typography fontSize={20} fontWeight='600'>
							Следите за нами в
						</Typography>
						<Typography>Instagram</Typography>
						<Typography>Facebook</Typography>
					</Box>
				</Box>

			</Container>

			<Divider />

			<Container sx={{pt:2}}>
				<Typography color="gray" fontWeight="500">OOO &quot;YESEXPRESS&quot;</Typography>
			</Container>
		</Box>
	);
};

export default Footer;