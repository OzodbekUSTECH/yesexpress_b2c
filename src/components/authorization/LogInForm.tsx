'use client';

import { Box, Typography, Stack } from '@mui/material';
import { useState } from 'react';
import Image from 'next/image';
import CodeForm from "@/src/components/authorization/components/CodeForm";
import PhoneForm from "@/src/components/authorization/components/PhoneForm";

export default function LoginForm() {
	const [phone, setPhone] = useState<string | null>(null);

	return (
		<Box
			sx={{
				maxWidth: 400,
				mx: 'auto',
				p: 3,
				borderRadius: 2,
				boxShadow: 3,
				bgcolor: 'background.paper',
			}}
		>
			<Stack spacing={2}>
				<Image src="/logo.png" alt="Logo" width={70} height={70} />
				<Typography variant="h5" align="center">
					Вход
				</Typography>

				{phone ? (
					<CodeForm phone_number={phone} clearPhone={() => setPhone(null)} />

				) : (
					<PhoneForm onSuccess={(phone) => setPhone(phone)} />
				)}

			</Stack>
		</Box>
	);
}
