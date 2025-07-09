'use client';

import React, { useState } from 'react';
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
import {
	usePostNewCardMutation,
	useVerifyNewCardMutation
} from '@/src/lib/store/slices/UserSlice';
import VerifyCardDialog from './VerifyCardDialog';

type AddCardDialogProps = {
	open: boolean;
	onClose: () => void;
};

type CardFormInputs = {
	expire: string;
	card_number: string;
	name: string;
};

const AddCardDialog: React.FC<AddCardDialogProps> = ({ open, onClose }) => {
	const { control, handleSubmit, reset } = useForm<CardFormInputs>();
	const [addCard, { isLoading }] = usePostNewCardMutation();
	const [verifyCard, { isLoading: isVerifying }] = useVerifyNewCardMutation();

	const [verifyOpen, setVerifyOpen] = useState(false);
	const [cardId, setCardId] = useState<number | null>(null);

	const onSubmit = async (formData: CardFormInputs) => {
		try {
			const response = await addCard(formData).unwrap();
			setCardId(response.data.card_id);
			setVerifyOpen(true);
			reset();
			onClose()
		} catch (err) {
			console.error('Failed to add card:', err);
		}
	};

	const handleVerifySuccess = () => {
		setVerifyOpen(false);
		setCardId(null);
		onClose(); // Close both dialogs
	};

	return (
		<>
			<Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
				<DialogTitle>Добавить карту</DialogTitle>
				<DialogContent>
					<Box
						component="form"
						onSubmit={handleSubmit(onSubmit)}
						display="flex"
						flexDirection="column"
						gap={2}
						mt={1}
					>
						<Controller
							name="card_number"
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
							name="expire"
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
						onClick={handleSubmit(onSubmit)}
						variant="contained"
						color="primary"
						disabled={isLoading}
					>
						Добавить
					</Button>
				</DialogActions>
			</Dialog>

			{cardId && (
				<VerifyCardDialog
					open={verifyOpen}
					cardId={cardId}
					onClose={() => setVerifyOpen(false)}
					onSuccess={handleVerifySuccess}
					verifyCard={verifyCard}
					isLoading={isVerifying}
				/>
			)}
		</>
	);
};

export default AddCardDialog;
