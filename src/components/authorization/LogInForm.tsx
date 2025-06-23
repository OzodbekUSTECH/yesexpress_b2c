'use client';

import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Stack } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Image from 'next/image';
import {
	useGetVerificationCodeMutation,
	useVerifyUserMutation,
} from '@/src/lib/store/slices/AuthSlices';
import {useRouter} from "next/navigation";
import {setUser} from "@/src/lib/store/features/userSlice";
import {useDispatch} from "react-redux";
import toast from 'react-hot-toast';

const phoneRegex = /^\+998\d{9}$/;

const phoneSchema = yup.object().shape({
	phone_number: yup
		.string()
		.required('Телефон обязателен')
		.matches(phoneRegex, 'Введите номер в формате +998XXXXXXXXX'),
});

const otpSchema = phoneSchema.shape({
	code: yup.number().min(4, 'Минимум 4 цифры').required('Введите код'),
});

const LoginForm = () => {
	const [showCodeInput, setShowCodeInput] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	const [getVerificationCode, { isLoading: isSending }] = useGetVerificationCodeMutation();
	const [verifyUser, { isLoading: isVerifying }] = useVerifyUserMutation();
	const dispatch = useDispatch();

	const {
		control,
		handleSubmit,
		resetField,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(showCodeInput ? otpSchema : phoneSchema),
		defaultValues: {
			phone_number: '',
			code: '',
		},
	});

	const onSubmit = async (data: { phone_number: string; code?: string }) => {
		setError(null);
		const { phone_number, code } = data;

		if (!showCodeInput) {
			try {
				await getVerificationCode({ phone_number }).unwrap();
				setShowCodeInput(true);
				resetField('code');
			} catch (err) {
				setError('Ошибка при отправке кода.');
			}
		} else {
			try {
				const response = await verifyUser({ phone_number, sms_code: code }).unwrap();

				// Send token to server to set cookie
				await fetch('/api/set-token', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ token: response.token }), // assuming token is here
				});

				dispatch(setUser({
					first_name: response.first_name,
					last_name: response.last_name,
					phone_number: response.phone_number,
					token: response.token,
				}));

				console.log('✅ Успешный вход');
				toast.success('Успешный вход!')
				router.push('/');

			} catch (err) {
				setError('Неверный код подтверждения.');
			}
		}
	};

	return (
		<Box
			component="form"
			onSubmit={handleSubmit(onSubmit)}
			sx={{
				maxWidth: 400,
				mx: 'auto',
				mt: 5,
				p: 3,
				borderRadius: 2,
				boxShadow: 3,
				bgcolor: 'background.paper',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'start',
				gap: '10px',
			}}
		>
			<Image src={'/logo.png'} alt="Logo" width={70} height={70} />
			<Typography variant="h5" align="center" gutterBottom>
				Вход
			</Typography>

			<Stack spacing={1}>
				<Controller
					name="phone_number"
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label="Телефон"
							variant="outlined"
							fullWidth
							placeholder="+998XXXXXXXXX"
							error={!!errors.phone_number}
							helperText={errors.phone_number?.message}
							disabled={showCodeInput}
						/>
					)}
				/>

				{showCodeInput && (
					<Controller
						name="code"
						control={control}
						render={({ field }) => (
							<TextField
								{...field}
								label="Код"
								variant="outlined"
								type="number"
								fullWidth
								placeholder="1234"
								error={!!errors.code}
								helperText={errors.code?.message}
							/>
						)}
					/>
				)}

				{error && (
					<Typography variant="body2" color="error">
						{error}
					</Typography>
				)}

				<Button
					type="submit"
					variant="contained"
					color="primary"
					fullWidth
					disabled={isSending || isVerifying}
				>
					{showCodeInput ? 'Подтвердить' : 'Получить код'}
				</Button>
			</Stack>
		</Box>
	);
};

export default LoginForm;
