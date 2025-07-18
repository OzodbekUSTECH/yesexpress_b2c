'use client';

import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, Button } from '@mui/material';
import { useGetVerificationCodeMutation } from '@/src/lib/store/slices/AuthSlices';
import {useTranslations} from "next-intl";

const schema = yup.object().shape({
	phone_number: yup
		.string()
		.required('Телефон обязателен')
		.matches(/^\+?998\d{9}$/, 'Введите номер в формате 998XXXXXXXXX'),
});

type PhoneFormData = {
	phone_number: string;
};

export default function PhoneForm({ onSuccess }: { onSuccess: (phone: string) => void }) {
	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<PhoneFormData>({ resolver: yupResolver(schema) });
	const t = useTranslations('header')

	const [getVerificationCode, { isLoading }] = useGetVerificationCodeMutation();

	const onSubmit = async (data: PhoneFormData) => {
		try {
			await getVerificationCode({ phone_number: data.phone_number }).unwrap();
			onSuccess(data.phone_number);
		} catch {
			alert('Ошибка при отправке кода');
		}
	};

	return (
		<form className={'flex flex-col gap-2'} onSubmit={handleSubmit(onSubmit)}>
			<Controller
				name="phone_number"
				control={control}
				render={({ field }) => (
					<TextField
						{...field}
						label={t("phoneNumber")}
						placeholder={'998XXXXXXXXX'}
						fullWidth
						error={!!errors.phone_number}
						helperText={errors.phone_number?.message}
					/>
				)}
			/>
			<Button type="submit" fullWidth variant="contained" disabled={isLoading}>
				{t("getCode")}
			</Button>
		</form>
	);
}
