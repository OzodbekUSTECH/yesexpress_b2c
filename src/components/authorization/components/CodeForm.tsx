'use client';

import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, Button } from '@mui/material';
import { useVerifyUserMutation } from '@/src/lib/store/slices/AuthSlices';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setUser } from '@/src/lib/store/features/userSlice';
import toast from 'react-hot-toast';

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
	const router = useRouter();

	const onSubmit = async (data: CodeFormData) => {
		try {
			const response = await verifyUser({
				phone_number,
				sms_code: Number(data.code),
			}).unwrap();

			await fetch('/api/set-token', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token: response.token }),
			});

			dispatch(setUser(response));
			toast.success('Успешный вход!');
			router.push('/');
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
						label="Код"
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
					Назад
				</Button>
				<Button type="submit" fullWidth variant="contained" disabled={isLoading}>
					Подтвердить
				</Button>
			</div>
		</form>
	);
}
