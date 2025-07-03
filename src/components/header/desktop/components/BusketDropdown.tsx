'use client';

import {
	Box,
	Button,
	Divider,
	IconButton,
	Menu,
	Typography,
	Avatar,
} from '@mui/material';
import {
	ShoppingBasket,
	Add as Plus,
	Remove as Minus,
} from '@mui/icons-material';
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import {
	incrementQuantity,
	decrementQuantity,
	clearCart,
} from '@/src/lib/store/features/CartSlice';
import foodImg from '@/src/assets/images/food.png';
import {formatNumberWithSpaces} from "@/src/helpers/formatNumberWithSpaces";
import {IoMdTrash} from "react-icons/io";
import {CartItem} from "@/src/types";

const BusketDropdown = () => {
	const cart = useSelector((state: RootState) => state.cart.items);
	const dispatch = useDispatch();

	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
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
		dispatch(incrementQuantity(item));
	};
	return (
		<>
			<Button
				onClick={handleClick}
				variant="contained"
				startIcon={<ShoppingBasket />}
				sx={{ borderRadius: '20px', px: 3, height: '60px' }}
			>
				{totalPrice.toLocaleString()} sum
			</Button>

			<Menu anchorEl={anchorEl} open={open} onClose={handleClose} sx={{ mt: 1 }}>
				<Box sx={{ width: 400, px: 2, py: 2 }}>
					<Box display="flex" justifyContent="space-between" alignItems="center">
						<Typography variant="h6">Корзина</Typography>
						<IconButton onClick={() => dispatch(clearCart())}>
							<IoMdTrash />
						</IconButton>
					</Box>

					<Divider sx={{ my: 1 }} />

					{cart && cart.map((item) => (
						<Box
							key={item.id}
							display="flex"
							alignItems="center"
							justifyContent="space-between"
							py={1}
							borderBottom="1px solid #eee"
						>
							<Avatar
								src={item.image || foodImg.src}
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

					<Divider sx={{ my: 2 }} />

					<Button
						fullWidth
						variant="contained"
						color="success"
						sx={{ borderRadius: '16px', py: 1.5, fontWeight: 'bold' }}
					>
						<Box display="flex" justifyContent="space-between" width="100%">
							<span>Next</span>
							<span>{totalPrice} sum</span>
						</Box>
					</Button>
				</Box>
			</Menu>
		</>
	);
};

export default BusketDropdown;
