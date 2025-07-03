'use client';

import {
    Box,
    Button,
    IconButton,
    Typography,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
} from '@mui/material';
import { Add as Plus, Remove as Minus } from '@mui/icons-material';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import { incrementQuantity, decrementQuantity } from '@/src/lib/store/features/CartSlice';
import { productType } from '@/src/types';
import {useEffect, useState} from 'react';
import { formatNumberWithSpaces } from '@/src/helpers/formatNumberWithSpaces';

interface Props {
    product: productType;
}

const RestaurantCart = ({ product }: Props) => {
    const dispatch = useDispatch();

    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({}); // optionId -> itemId
    const cart = useSelector((state: RootState) => state.cart);
    const hasOptions = product.options && product.options.length > 0;

    const cartItem = useSelector((state: RootState) =>
        state.cart.items.find(
            (item) =>
                item.id === product.id &&
                JSON.stringify(item.options) === JSON.stringify(Object.values(selectedOptions || {}))
        )
    );

    const quantity = cartItem?.quantity || 0;

    const handleAdd = () => {
        if (hasOptions) {
            const selectedOptionIds = Object.values(selectedOptions || {});
            const existsInCart = cart.items.find(
                (item) =>
                    item.id === product.id &&
                    JSON.stringify(item.options) === JSON.stringify(selectedOptionIds)
            );

            if (existsInCart) {
                dispatch(
                    incrementQuantity({
                        id: product.id,
                        name: product.name_ru,
                        image: product.image,
                        price: product.price_display,
                        options: selectedOptionIds,
                        quantity: existsInCart.quantity,
                    })
                );
            } else {
                setDialogOpen(true); // open dialog only on first add
            }
        } else {
            dispatch(
                incrementQuantity({
                    id: product.id,
                    name: product.name_ru,
                    image: product.image,
                    price: product.price_display,
                    options: [],
                    quantity: quantity,
                })
            );
        }
    };

    const confirmOptionSelection = () => {
        const selectedOptionItemIds = Object.values(selectedOptions);
        dispatch(
            incrementQuantity({
                id: product.id,
                name: product.name_ru,
                image: product.image,
                price: product.price_display,
                options: selectedOptionItemIds,
                quantity: quantity,
            })
        );
        setDialogOpen(false);
    };

    useEffect(() => {
        if (cartItem) {
            const mappedOptions: Record<number, number> = {};
            product.options?.forEach((option) => {
                const matched = option.items.find((i) => cartItem.options.includes(i.id));
                if (matched) {
                    mappedOptions[option.id] = matched.id;
                }
            });
            setSelectedOptions(mappedOptions);
        }
    }, [cartItem, product.options]);

    return (
        <>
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
                            onClick={handleAdd}
                            sx={{ borderRadius: 4 }}
                        >
                            Add
                        </Button>
                    ) : (
                        <Box display="flex" alignItems="center" gap={2}>
                            <IconButton
                                color="primary"
                                onClick={() =>
                                    dispatch(
                                        decrementQuantity({
                                            id: product.id,
                                            options: Object.values(selectedOptions || {}),
                                        })
                                    )
                                }
                            >
                                <Minus />
                            </IconButton>
                            <Typography fontWeight="bold">{quantity}</Typography>
                            <IconButton
                                color="primary"
                                onClick={handleAdd}
                            >
                                <Plus />
                            </IconButton>
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* Dialog for Options */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth>
                <DialogTitle>Выберите опции</DialogTitle>
                <DialogContent dividers>
                    {product.options?.map((option) => (
                        <FormControl key={option.id} component="fieldset" sx={{ my: 2 }}>
                            <FormLabel>{option.title_ru}</FormLabel>
                            <RadioGroup
                                value={selectedOptions[option.id] || ''}
                                onChange={(e) =>
                                    setSelectedOptions((prev) => ({
                                        ...prev,
                                        [option.id]: parseInt(e.target.value),
                                    }))
                                }
                            >
                                {option.items.map((item) => (
                                    <FormControlLabel
                                        key={item.id}
                                        value={item.id}
                                        control={<Radio />}
                                        label={`${item.title_ru} (+${formatNumberWithSpaces(item.adding_price)} sum)`}
                                    />
                                ))}
                            </RadioGroup>
                        </FormControl>
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Отмена</Button>
                    <Button onClick={confirmOptionSelection} variant="contained">
                        Добавить
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default RestaurantCart;
