'use client';

import {
  Box,
  Button,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Avatar,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  ShoppingBasket,
  MoreVert,
  Add as Plus,
  Remove as Minus,
  LocalShipping as Truck,
} from '@mui/icons-material';
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import {
  incrementQuantity,
  decrementQuantity,
  clearCart,
} from '@/src/lib/store/features/CartSlice';
import Image from 'next/image';
import foodImg from '@/src/assets/images/food.png';
import {formatNumberWithSpaces} from "@/src/helpers/formatNumberWithSpaces";

const BusketDropdown = () => {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = 5000;
  const deliveryFee = 15000;
  const finalPrice = totalPrice + serviceFee + deliveryFee;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  console.log(cart)

  return (
      <>
        <Button
            onClick={handleClick}
            variant="contained"
            color="success"
            startIcon={<ShoppingBasket />}
            sx={{ borderRadius: '20px', px: 3 }}
        >
          {totalPrice.toLocaleString()} sum
        </Button>

        <Menu anchorEl={anchorEl} open={open} onClose={handleClose} sx={{ mt: 1 }}>
          <Box sx={{ width: 400, px: 2, py: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">Basket</Typography>
              <IconButton onClick={() => dispatch(clearCart())}>
                <MoreVert />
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
                    <IconButton onClick={() => dispatch(decrementQuantity(item.id))}>
                      <Minus fontSize="small" />
                    </IconButton>
                    <Typography fontWeight="bold">{item.quantity}</Typography>
                    <IconButton onClick={() => dispatch(incrementQuantity(item.id))}>
                      <Plus fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
            ))}

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
              <Typography>Service fee</Typography>
              <Typography fontWeight="bold">{serviceFee} sum</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Box display="flex" alignItems="center" gap={1}>
                <Truck />
                <Typography>Delivery</Typography>
              </Box>
              <Typography fontWeight="bold">{deliveryFee} sum</Typography>
            </Box>

            <Button
                fullWidth
                variant="contained"
                color="success"
                sx={{ borderRadius: '16px', py: 1.5, fontWeight: 'bold' }}
            >
              <Box display="flex" justifyContent="space-between" width="100%">
                <span>Next</span>
                <span>{finalPrice} sum</span>
              </Box>
            </Button>
          </Box>
        </Menu>
      </>
  );
};

export default BusketDropdown;
