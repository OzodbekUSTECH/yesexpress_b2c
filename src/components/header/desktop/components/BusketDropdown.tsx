'use client';

import {
	Box,
	Button,
	Divider,
	IconButton,
	Menu,
	Typography,
	Avatar, Badge,
} from '@mui/material';
import {
	ShoppingBasket,
	Add as Plus,
	Remove as Minus,
} from '@mui/icons-material';
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import {
	incrementQuantity,
	decrementQuantity,
} from '@/src/lib/store/features/CartSlice';
import { formatNumberWithSpaces } from "@/src/helpers/formatNumberWithSpaces";
import { CartItem, userType } from "@/src/types";
import { useRouter } from "next/navigation";
import {ShoppingBasketIcon} from "lucide-react";

interface IBusketDropdown {
	user: userType | undefined;
	openLogInDialog: () => void
}

const BusketDropdown = ({ user, openLogInDialog }: IBusketDropdown) => {
	const { items: cart, institutionId } = useSelector((state: RootState) => state.cart);
	const dispatch = useDispatch();
	const router = useRouter();

	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const open = Boolean(anchorEl);
	const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const handleClick = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => setAnchorEl(null);

	const handleDecrement = (item: CartItem) => {
		dispatch(decrementQuantity({ id: item.id, options: item.options }));
	};

	const handleIncrement = (item: CartItem) => {
		dispatch(incrementQuantity({ institutionId, ...item }));
	};

	if (!mounted) return null;

	return (
		<>
			<Button
				onClick={handleClick}
				variant="contained"
				startIcon={<ShoppingBasket />}
				sx={{
					borderRadius: '20px',
					px: 3,
					height: '60px',
					display: { xs: 'none', lg: 'flex' } // ✅ Only visible on lg+
				}}
			>
				{totalPrice.toLocaleString()} сум
			</Button>
			<IconButton
				onClick={handleClick}
				sx={{display: {lg: 'none'}}}
			>
				<ShoppingBasket />
			</IconButton>

			<Menu anchorEl={anchorEl} open={open} onClose={handleClose} sx={{ mt: 1 }}>
				<Box sx={{ width: 400, px: 2, py: 2 }}>
					<Box display="flex" justifyContent="space-between" alignItems="center">
						<Typography variant="h6">Корзина</Typography>
						<Badge
							color="error"
							variant="dot"
							overlap="circular"
							invisible={cart.length === 0}
							sx={{
								position: 'relative',
								'.MuiBadge-badge': {
									top: 4,
									right: 4,
								},
							}}
						>
							<IconButton
								onClick={handleClick}
								sx={{ display: { lg: 'none' } }}
							>
								<ShoppingBasketIcon />
							</IconButton>
						</Badge>
					</Box>

					<Divider sx={{ my: 1 }} />

					{cart.map((item) => (
						<Box
							key={item.id}
							display="flex"
							alignItems="center"
							justifyContent="space-between"
							py={1}
							borderBottom="1px solid #eee"
						>
							<Avatar
								src={item.image || ''}
								variant="rounded"
								sx={{ width: 56, height: 56, mr: 2 }}
							/>
							<Box flexGrow={1}>
								<Typography noWrap fontWeight={500}>
									{item.name}
								</Typography>
								<Typography variant="body2" color="text.secondary">
									{formatNumberWithSpaces(item.price)} sum
								</Typography>
							</Box>
							<Box
								display="flex"
								alignItems="center"
								bgcolor="grey.100"
								borderRadius={2}
								px={1}
							>
								<IconButton onClick={() => handleDecrement(item)}>
									<Minus fontSize="small" />
								</IconButton>
								<Typography fontWeight="bold">{item.quantity}</Typography>
								<IconButton onClick={() => handleIncrement(item)}>
									<Plus fontSize="small" />
								</IconButton>
							</Box>
						</Box>
					))}

					<Button
						fullWidth
						variant="contained"
						color="success"
						sx={{ borderRadius: '16px', py: 1.5, fontWeight: 'bold' }}
						onClick={() => {
							if(user?.phone_number) {
								router.push('/cart')
							} else {
								openLogInDialog()
							}
						}}
					>
						{user?.phone_number ? (
							<Box display="flex" justifyContent="space-between" width="100%">
								<span>Продолжить</span>
								<span>{totalPrice} sum</span>
							</Box>
						) : (
							<Box display="flex" justifyContent="center" width="100%" sx={{cursor: 'pointer'}}>
								<span>Войдите</span>
							</Box>
						)}
					</Button>
				</Box>
			</Menu>
		</>
	);
};

export default BusketDropdown;
