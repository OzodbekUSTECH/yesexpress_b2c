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
    Radio, Avatar,
} from '@mui/material';
import { Add as Plus, Remove as Minus } from '@mui/icons-material';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import { incrementQuantity, decrementQuantity } from '@/src/lib/store/features/CartSlice';
import { optionsType, productType} from '@/src/types';
import { useEffect, useState } from 'react';
import { formatNumberWithSpaces } from '@/src/helpers/formatNumberWithSpaces';
import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";

interface Props {
    product: productType;
    institutionId: number | null;
}

const RestaurantCart = ({ product, institutionId }: Props) => {
    const dispatch = useDispatch();
    const t = useTranslations('institution');

    const [dialogOpen, setDialogOpen] = useState(false);
    const [dialogViewOpen, setDialogViewOpen] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
    const cart = useSelector((state: RootState) => state.cart);
    const hasOptions = product.options && product.options.length > 0;
    const locale = useLocale()

    const cartItem = useSelector((state: RootState) =>
        state.cart.items.find(
            (item) =>
                item.id === product.id &&
                JSON.stringify(item.options) === JSON.stringify(Object.values(selectedOptions || {}))
        )
    );

    const getLocalizedName = (product: productType) => {
        const fallback = product.name_ru;
        return (
            (locale === 'en' && product.name_en) ||
            (locale === 'uz' && product.name_uz) ||
            fallback
        );
    };
    const getLocalizedTitle = (option: optionsType | any) => {
        const fallback = option.title_ru;
        return (
            (locale === 'en' && option.title_en) ||
            (locale === 'uz' && option.title_uz) ||
            fallback
        );
    };
    const getLocalizedDescription = (product: productType) => {
        const fallback = product.description_ru;
        return (
            (locale === 'en' && product.description_en) ||
            (locale === 'uz' && product.description_uz) ||
            fallback
        );
    };

    const quantity = cartItem?.quantity || 0;

    const calculateFinalPrice = (selectedIds: number[]) => {
        const selectedItems = product.options?.flatMap((opt) =>
            opt.items.filter((i) => selectedIds.includes(i.id))
        ) || [];
        const totalAddingPrice = selectedItems.reduce((sum, item) => sum + item.adding_price, 0);
        return product.price == 0 ? product.price + totalAddingPrice : product.price_display;
    };

    const handleAdd = () => {
        const selectedOptionIds = Object.values(selectedOptions || {});
        const finalPrice = calculateFinalPrice(selectedOptionIds);

        if (hasOptions) {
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
                        price: finalPrice,
                        options: selectedOptionIds,
                        quantity: quantity,
                        institutionId: institutionId ?? 0,
                    })
                );
            } else {
                setDialogOpen(true);
            }
        } else {
            dispatch(
                incrementQuantity({
                    id: product.id,
                    name: product.name_ru,
                    image: product.image,
                    price: finalPrice,
                    options: [],
                    quantity: quantity,
                    institutionId: institutionId ?? 0,
                })
            );
        }
    };

    const confirmOptionSelection = () => {
        const selectedOptionItemIds = Object.values(selectedOptions);
        const finalPrice = calculateFinalPrice(selectedOptionItemIds);

        dispatch(
            incrementQuantity({
                id: product.id,
                name: product.name_ru,
                image: product.image,
                price: finalPrice,
                options: selectedOptionItemIds,
                quantity: quantity,
                institutionId: institutionId ?? 0,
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
            <Card sx={{ borderRadius: '24px', pb:0  }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, justifyContent: 'space-between', height: '100%', p:{lg:2, xs:1}, pb:{lg:2, xs:'8px'} ,}}>
                    <Box>
                        <Box sx={{ width: '100%', height: {lg:'250px', xs:'150px'}, position: 'relative' }}>
                            <Image
                                src={product.image}
                                alt={product.name_ru}
                                fill
                                style={{ borderRadius: '16px', objectFit: 'cover' }}
                                onClick={() => setDialogViewOpen(true)}
                            />
                        </Box>
                        <Box width="100%" textAlign="left">
                            <Typography variant="h5" fontWeight="bold">
                                {formatNumberWithSpaces(product.price_display)} {t('currency')}
                            </Typography>
                            <Typography variant="body1">{getLocalizedName(product)}</Typography>
                        </Box>
                    </Box>

                    {quantity === 0 ? (
                        <Button
                            variant="outlined"
                            startIcon={<Plus />}
                            onClick={handleAdd}
                            fullWidth
                            sx={{ borderRadius: '16px' }}
                        >
                            {t('addBtn')}
                        </Button>
                    ) : (
                        <Box
                            sx={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 2,
                                border: '1px solid #19AF51',
                                borderRadius: '16px',
                            }}
                        >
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
                            <IconButton color="primary" onClick={handleAdd}>
                                <Plus />
                            </IconButton>
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* Dialog for Options */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth>
                <DialogTitle>{t('choose')}</DialogTitle>
                <DialogContent dividers>
                    {product.options?.map((option) => (
                        <FormControl key={option.id} component="fieldset" sx={{ my: 2 }}>
                            <FormLabel>{getLocalizedTitle(option)}</FormLabel>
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
                                        label={`${getLocalizedTitle(item)} (${formatNumberWithSpaces(item.adding_price)} ${t("currency")})`}
                                    />
                                ))}
                            </RadioGroup>
                        </FormControl>
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>{t('cancel')}</Button>
                    <Button
                        onClick={confirmOptionSelection}
                        variant="contained"
                        disabled={
                            Object.keys(selectedOptions).length !== (product.options?.length || 0)
                        }
                    >
                        {t('addBtn')}
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog open={dialogViewOpen} onClose={() => setDialogViewOpen(false)}>
                <DialogContent sx={{
                    display: 'flex',
                    gap:1,
                }}>
                    <div className="w-[40%] shrink-0">
                        <Avatar
                            sx={{width:'100%', height:'100%'}}
                            variant={'rounded'}
                            src={product.image}
                            alt="product-cart-img"
                        />
                    </div>
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}>
                        <Box>
                            <Typography fontWeight={'600'} fontSize={22}>{getLocalizedName(product)}</Typography>
                            <Typography  fontWeight={'500'} fontSize={18}>
                                {formatNumberWithSpaces(product.price_display)} {t('currency')}
                            </Typography>
                        </Box>
                           <Box>
                               <Typography>
                                   {getLocalizedDescription(product)}
                               </Typography>
                               {quantity === 0 ? (
                                   <Button
                                       variant="outlined"
                                       startIcon={<Plus />}
                                       onClick={handleAdd}
                                       fullWidth
                                       sx={{ borderRadius: '16px' }}
                                   >
                                       {t('addBtn')}
                                   </Button>
                               ) : (
                                   <Box
                                       sx={{
                                           width: '100%',
                                           display: 'flex',
                                           alignItems: 'center',
                                           justifyContent: 'center',
                                           gap: 2,
                                           border: '1px solid #19AF51',
                                           borderRadius: '16px',
                                       }}
                                   >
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
                                       <IconButton color="primary" onClick={handleAdd}>
                                           <Plus />
                                       </IconButton>
                                   </Box>
                               )}

                           </Box>
                    </Box>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default RestaurantCart;
