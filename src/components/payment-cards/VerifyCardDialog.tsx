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

type Props = {
	open: boolean;
	cardId: number;
	onClose: () => void;
	onSuccess: () => void;
	onError?: (err: any) => void;
	verifyCard: (data: { card_id: number; code: string }) => Promise<any>;
	isLoading?: boolean;
};

type OtpFormInputs = {
	code: string;
};

const VerifyCardDialog: React.FC<Props> = ({
											   open,
											   cardId,
											   onClose,
											   onSuccess,
											   verifyCard,
											   isLoading,
											   onError
										   }) => {
	const {
		control,
		handleSubmit,
		reset
	} = useForm<OtpFormInputs>();

	const onSubmit = async (formData: OtpFormInputs) => {
		try {
			await verifyCard({ card_id: cardId, code: formData.code });
			reset();
			onSuccess();
		} catch (err) {
			onError?.(err);
		}
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
			<DialogTitle>Подтвердите карту</DialogTitle>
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
						name="code"
						control={control}
						defaultValue=""
						rules={{ required: 'Введите код из SMS' }}
						render={({ field, fieldState }) => (
							<TextField
								label="Код из SMS"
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
					Подтвердить
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default VerifyCardDialog;
