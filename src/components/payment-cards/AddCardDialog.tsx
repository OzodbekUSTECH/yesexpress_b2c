'use client';

import React from 'react';
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	TextField,
	Button,
	Box
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { usePostNewCardMutation } from '@/src/lib/store/slices/UserSlice';
import { getTokenFromLocalStorage } from '@/src/helpers/getTokenFromLocalStorage';

type AddCardDialogProps = {
	open: boolean;
	onClose: () => void;
};

type CardFormInputs = {
	expires: string;
	hidden_number: string;
	name: string;
};

const AddCardDialog: React.FC<AddCardDialogProps> = ({ open, onClose }) => {
	const { control, handleSubmit, reset } = useForm<CardFormInputs>();
	const [addCard, { isLoading }] = usePostNewCardMutation();

	const onSubmit = async (formData: CardFormInputs) => {
		const token = getTokenFromLocalStorage();
		const payload = {
			token,
			...formData,
		};

		try {
			await addCard(payload).unwrap();
			reset();
			onClose();
		} catch (err) {
			console.error('Failed to add card:', err);
		}
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
			<DialogTitle>Добавить карту</DialogTitle>
			<DialogContent>
				<Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2} mt={1}>
					<Controller
						name="hidden_number"
						control={control}
						defaultValue=""
						rules={{ required: 'Введите номер карты' }}
						render={({ field, fieldState }) => (
							<TextField
								label="Номер карты"
								fullWidth
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
								{...field}
							/>
						)}
					/>
					<Controller
						name="expires"
						control={control}
						defaultValue=""
						rules={{ required: 'Введите срок действия' }}
						render={({ field, fieldState }) => (
							<TextField
								label="Срок действия"
								fullWidth
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
								{...field}
							/>
						)}
					/>


					<Controller
						name="name"
						control={control}
						defaultValue=""
						rules={{ required: 'Введите имя владельца' }}
						render={({ field, fieldState }) => (
							<TextField
								label="Имя владельца"
								fullWidth
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
								{...field}
							/>
						)}
					/>
				</Box>
			</DialogContent>
			<DialogActions>
				<Button onClick={onClose}>Отмена</Button>
				<Button
					type="submit"
					variant="contained"
					color="primary"
					onClick={handleSubmit(onSubmit)}
					disabled={isLoading}
				>
					Добавить
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default AddCardDialog;
