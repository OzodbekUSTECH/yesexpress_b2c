'use client';

import {
    Box,
    Button,
    IconButton,
    Typography,
    Card,
    CardContent,
} from '@mui/material';
import { Add as Plus, Remove as Minus } from '@mui/icons-material';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import { incrementQuantity, decrementQuantity } from '@/src/lib/store/features/CartSlice';
import { productType } from '@/src/types';
import { formatNumberWithSpaces } from '@/src/helpers/formatNumberWithSpaces';

interface Props {
    product: productType;
}

const RestaurantCart = ({ product }: Props) => {
    const dispatch = useDispatch();
    const cartItem = useSelector((state: RootState) =>
        state.cart.items.find((item) => item.id === product.id)
    );

    const quantity = cartItem?.quantity || 0;

    return (
        <Card sx={{ borderRadius: 4 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Image
                    src={product.image}
                    alt={product.name_ru}
                    width={300}
                    height={300}
                    style={{ borderRadius: 16 }}
                />
                <Box width="100%" textAlign="left">
                    <Typography variant="h5" fontWeight="bold">
                        {formatNumberWithSpaces(product.price_display)} sum
                    </Typography>
                    <Typography variant="body1">{product.name_ru}</Typography>
                </Box>

                {quantity === 0 ? (
                    <Button
                        variant="outlined"
                        startIcon={<Plus />}
                        onClick={() =>
                            dispatch(
                                incrementQuantity({
                                    id: product.id,
                                    name: product.name_ru,
                                    image: product.image,
                                    price: product.price_display,
                                })
                            )
                        }
                        sx={{ borderRadius: 4 }}
                    >
                        Add
                    </Button>
                ) : (
                    <Box display="flex" alignItems="center" gap={2}>
                        <IconButton
                            color="primary"
                            onClick={() => dispatch(decrementQuantity(product.id))}
                        >
                            <Minus />
                        </IconButton>
                        <Typography fontWeight="bold">{quantity}</Typography>
                        <IconButton
                            color="primary"
                            onClick={() =>
                                dispatch(
                                    incrementQuantity({
                                        id: product.id,
                                        name: product.name_ru,
                                        image: product.image,
                                        price: product.price_display,
                                    })
                                )
                            }
                        >
                            <Plus />
                        </IconButton>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};

export default RestaurantCart;
