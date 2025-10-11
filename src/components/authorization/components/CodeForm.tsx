'use client';

import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, Button } from '@mui/material';
import { useVerifyUserMutation } from '@/src/lib/store/slices/AuthSlices';
import { useDispatch } from 'react-redux';
import { setUser } from '@/src/lib/store/features/userSlice';
import toast from 'react-hot-toast';
import {addressType} from "@/src/types";
import {useTranslations} from "next-intl";

const schema = yup.object().shape({
	code: yup
		.string()
		.required('Введите код')
		.matches(/^\d+$/, 'Код должен содержать только цифры')
		.min(4, 'Минимум 4 цифры'),
});

type CodeFormData = {
	code: string;
};

export default function CodeForm({ phone_number, clearPhone }: { phone_number: string, clearPhone: (phone: null) => void }) {
	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<CodeFormData>({ resolver: yupResolver(schema) });

	const [verifyUser, { isLoading }] = useVerifyUserMutation();
	const dispatch = useDispatch();
	const t = useTranslations('header')

	const onSubmit = async (data: CodeFormData) => {
		try {
			const response = await verifyUser({
				phone_number,
				sms_code: Number(data.code),
			}).unwrap();

			const userJSON = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/addresses/`, {
				method: 'GET',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Token ${response.token}`,
				},
			});

			const addresses: addressType[] = await userJSON.json()
			const currentAddress = addresses?.find(item => item.is_current)

			await fetch('/api/set-token', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token: response.token, address:currentAddress }),
			});

			dispatch(setUser(response));
			toast.success('Успешный вход!');
		} catch {
			toast.error('Неверный код подтверждения');
		}
	};

	return (
		<form className={'flex flex-col gap-2'} onSubmit={handleSubmit(onSubmit)}>
			<Controller
				name="code"
				control={control}
				render={({ field }) => (
					<TextField
						{...field}
						label={t('code')}
						fullWidth
						error={!!errors.code}
						helperText={errors.code?.message}
					/>
				)}
			/>
			<div className={'flex gap-2'}>
				<Button
					variant="text"
					onClick={() => {
						clearPhone(null)
					}}
				>
					{t('back')}
				</Button>
				<Button type="submit" fullWidth variant="contained" disabled={isLoading}>
					{t('confirm')}
				</Button>
			</div>
		</form>
	);
}
