'use client';

import { Stack } from '@mui/material';
import { useState } from 'react';
import CodeForm from "@/src/components/authorization/components/CodeForm";
import PhoneForm from "@/src/components/authorization/components/PhoneForm";

export default function LoginForm() {
	const [phone, setPhone] = useState<string | null>(null);

	return (

		<Stack spacing={2} py={2}>

			{phone ? (
				<CodeForm phone_number={phone} clearPhone={() => setPhone(null)} />

			) : (
				<PhoneForm onSuccess={(phone) => setPhone(phone)} />
			)}

		</Stack>
	);
}
