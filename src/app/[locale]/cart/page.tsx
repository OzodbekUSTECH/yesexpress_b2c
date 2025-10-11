'use client'

import {
	Avatar,
	Box, Button,
	Card, CardActions,
	CardContent,
	CardHeader,
	Dialog,
	DialogContent,
	DialogTitle,
	IconButton,
	Typography,
	TextField,
	Alert
} from "@mui/material";
import {
	useGetUserAddressesQuery,
	useGetUserCardsQuery,
	useUpdateUserAddressMutation,
	useGetPromocodeInfoMutation
} from "@/src/lib/store/slices/UserSlice";
import {MdAdd, MdEdit} from "react-icons/md";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@/src/lib/store/store";
import {CartItem, promoType} from "@/src/types";
import {clearCart, decrementQuantity, incrementQuantity} from "@/src/lib/store/features/CartSlice";
import {IoMdTrash} from "react-icons/io";
import React, {useState} from "react";
import {formatNumberWithSpaces} from "@/src/helpers/formatNumberWithSpaces";
import {Minus, Plus} from "lucide-react";
import {IoCardOutline} from "react-icons/io5";
import {GiPaperBagOpen, GiTakeMyMoney} from "react-icons/gi";
import {useGetDeliveryPriceQuery, useGetInstitutionDetailQuery} from "@/src/lib/store/slices/InstitutionSlices";
import Swal from 'sweetalert2'
import AddCardDialog from "@/src/components/payment-cards/AddCardDialog";
import {useRouter} from "next/navigation";
import AddAddressDialog from "@/src/components/address/AddAdressDialog";
import {useTranslations} from "next-intl";


const Cart = () => {
	const {items:cart , institutionId} = useSelector((state: RootState) => state.cart);
	const {data: addresses} = useGetUserAddressesQuery()
	const {data: cards} = useGetUserCardsQuery()
	const [updateAddress] = useUpdateUserAddressMutation()
	const {token} = useSelector((state: RootState) => state.user);
	const selectedAddress = addresses?.find(item => item.is_current)
	const {data: institution} = useGetInstitutionDetailQuery({id:institutionId, params:{
		address: selectedAddress?.id, lat: selectedAddress?.latitude, long: selectedAddress?.longitude,
		}})
	const {data: delivery} = useGetDeliveryPriceQuery({institution: institutionId, address: selectedAddress?.id})
	const router = useRouter()
	const t = useTranslations('cart')

	const [getPromoInfo] = useGetPromocodeInfoMutation()
	const [promoDialogOpen, setPromoDialogOpen] = useState(false);
	const [promocode, setPromocode] = useState<promoType | null>(null);
	const [promoInput, setPromoInput] = useState('');
	const [promoError, setPromoError] = useState<string | null>(null);

	const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
	const [pamentType, setPamentType] = useState<{id:number, card:string} | 'cash'>('cash');

	const [addCardDialogOpen, setAddCardDialogOpen] = useState(false);
	const [addAddressDialogOpen, setAddAddressDialogOpen] = useState(false);

	const dispatch = useDispatch();

	let totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const packageQuantity = institution?.package_addition_amount > 0 ? Math.ceil(totalPrice / institution?.package_addition_amount) : 0
	let mealsPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	if (institution?.package_addition_amount > 0) {
		totalPrice = totalPrice + institution?.package_amount * packageQuantity;
		mealsPrice = mealsPrice + institution?.package_amount * packageQuantity;
	}

	if (promocode && totalPrice >= promocode.min_order_sum) {
		totalPrice -= promocode.sum;
	}

	const priceWithDelivery = totalPrice + delivery?.price;

	const handleDecrement = (item: CartItem) => {
		dispatch(decrementQuantity({ id: item.id, options: item.options }));
	};

	const handleIncrement = (item: CartItem) => {
		dispatch(incrementQuantity({institutionId, ...item}));
	};

	const changeCurrentAddress = (id: number) => {
		const is_current = true
		updateAddress({id, body:{is_current}})
	}

	const submitOrder = async () => {
		const items = cart.map((item: CartItem) => (
			{
				"product": item.id,
				"count": item.quantity,
				"options": item.options
			}
		))

		const order = {
			"item_groups": [
				{
					"institution": institution?.id,
					"institution_address": {
						"longitude": institution?.address?.longitude,
						"latitude": institution?.address?.latitude
					},
					"items":items
				}
			],
			"payment_method": pamentType !== 'cash' ? 'payme' : 'cash',
			"address": selectedAddress?.id,
			"address_coordinates": selectedAddress,
			"payment": {
				"payment_type": "INCOME",
				"payment_method": pamentType !== 'cash' ? 'payme' : 'cash',
				"amount": priceWithDelivery,
			},
			"card": pamentType !== 'cash' ? pamentType.id : null,
			"package_amount": institution?.package_amount,
			"package_quantity": packageQuantity,
			promocode: promoInput
		}

		const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/orders/`, {
			method: "POST",
			headers: {
				'Authorization': `Token ${token}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(order)
		})
		const data = await res.json();

		if (res.status === 200 || res.status === 201) {
			router.push(`/orders/${data.id}/`)
			dispatch(clearCart())
		}
	}

	const handlePaymentChange = (type: {id:number, card:string} | 'cash') => {
		if(type === 'cash') {
			Swal.fire({
				title: "Вы уверены что хотите поменять метод оплаты на наличные?",
				icon: "warning",
				showCancelButton: true,
				confirmButtonColor: "#19AF51",
				cancelButtonColor: "#d33",
				confirmButtonText: "Да!",
				cancelButtonText: "Нет"
			}).then((result) => {
				if (result.isConfirmed) {
					setPamentType('cash')
				}
			});
			return;
		}

		if (type?.id) {
			Swal.fire({
				title: `Вы уверены что хотите поменять метод оплаты на карту(${type?.card})?`,
				icon: "warning",
				showCancelButton: true,
				confirmButtonColor: "#19AF51",
				cancelButtonColor: "#d33",
				confirmButtonText: "Да!",
				cancelButtonText: "Нет"
			}).then((result) => {
				if (result.isConfirmed) {
					setPamentType(type)
				}
			});
		}
	}

	return (
		<Box sx={{ display: 'flex', justifyContent: 'center', pt: { xs: 10, lg: 15 }, px: {xs: 2, lg: 20} }}>
			<Box sx={{ display: 'flex', flexDirection: {xs: 'column', lg: 'row'}, gap: 4, maxWidth: '1040px', width: '100%' }}>
				{/* LEFT SIDE - Address and Cart Items */}
				<Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
					<Card sx={{p:{xs:0, lg: 2}}}>
						<CardHeader title={t('address')} titleTypographyProps={{ fontWeight: 'bold' }} />
						<CardContent>
							{addresses?.map((address) => (
								<Box
									onClick={() => changeCurrentAddress(address.id)}
									key={address.id}
									sx={
										{
											p:2,
											border:`2px solid ${address.is_current ? '#19AF51' : 'rgb(230, 235, 241)'}`,
											borderRadius:'12px',
											mb:1,
											cursor:'pointer',
										}
									}
								>
									<Typography variant="subtitle1">{address.name}</Typography>
									<Typography variant="subtitle2">{address.street}</Typography>
								</Box>
							))}
							<Box
								onClick={() => setAddAddressDialogOpen(true)}
								style={
									{
										display: 'flex',
										gap:'10px',
										padding:'16px',
										border:`2px solid rgb(230, 235, 241)`,
										borderRadius:'12px',
										marginBottom:'8px',
										cursor:'pointer',
									}
								}
							>
								<MdAdd size={24} />  <Typography variant="subtitle1"> {t('addNewAddress')}</Typography>
							</Box>
						</CardContent>
					</Card>
					<Card sx={{p:{xs:0, lg: 2}}}>
						<CardHeader title={t('urOrder')} titleTypographyProps={{ fontWeight: 'bold' }} action={
							<IconButton onClick={() => dispatch(clearCart())}>
								<IoMdTrash />
							</IconButton>
						}/>
						<CardContent>
							{cart && cart.map((item) => (
								<Box
									key={item.id}
									display="flex"
									alignItems="center"
									justifyContent="space-between"
									gap={1}
									py={1}

								>
									<Avatar
										src={item.image || ''}
										variant="rounded"
										sx={{ width: {xs: 56, lg: 96}, height: {xs: 56, lg: 96}, mr: {xs: 1, lg: 2}, borderRadius:'16px' }}
									/>
									<Box flexGrow={1}>
										<Typography sx={{ maxWidth: '50%', fontWeight: 500 }}>
											{item.name}
										</Typography>
										<Typography variant="body2" color="text.secondary">
											{formatNumberWithSpaces(item.price)} {t('currency')}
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
							{institution?.package_addition_amount !== 0 && (
								<Box
									display="flex"
									alignItems="center"
									justifyContent="space-between"
									width="100%"
									py={1}
								>
									<GiPaperBagOpen size={54} style={{ width: 96, height: 96, marginRight:'16px', borderRadius:'16px' }} />
									<Box flexGrow={1}>
										<Typography noWrap fontWeight={500}>
											{t('package')}
										</Typography>
										<Typography variant="body2" color="text.secondary">
											{formatNumberWithSpaces(institution?.package_amount)} {t('currency')}
										</Typography>
									</Box>
									<Typography  fontWeight="bold">
										{packageQuantity} {t('pieces')}
									</Typography>
								</Box>
							)}
						</CardContent>
					</Card>
				</Box>
				<Box sx={{ width: {xs: '100%', lg: 350}, flexShrink: 0, position: 'sticky', top: '120px', alignSelf: 'flex-start' }}>
					<Card sx={{p:{xs:0, lg: 2}}}>
						<CardHeader title={t("paymentMethod")} titleTypographyProps={{ fontWeight: 'bold' }} action={
							<IconButton onClick={() => setPaymentDialogOpen(true)}>
								<MdEdit />
							</IconButton>
						}/>
						<CardContent>
							<Box
								sx={
									{
										p:2,
										border:`2px solid #19AF51`,
										borderRadius:'12px',
										mb:1,
										cursor:'pointer',
										display:'flex',
										alignItems:'center',
										gap:2
									}
								}
							>
								{pamentType === 'cash' && <GiTakeMyMoney size={24} />}
								{typeof pamentType === 'object' && <IoCardOutline size={24} />}

								{pamentType === 'cash' && <Typography variant="subtitle1">Наличные</Typography>}
								{typeof pamentType === 'object' && <Typography variant="subtitle1">Карта {pamentType?.card}</Typography>}

							</Box>
							<Button
								fullWidth
								variant={'contained'}
								sx={{ color: 'white', mb: 1 }}
								onClick={() => setPromoDialogOpen(true)}
							>
								{t("enterPromocode")}
							</Button>
							<Box
								sx={{
									borderTop: '2px solid #eee',
									py:1
								}}
							>
								<Typography fontSize={18}>{t("chosenMeals")} {formatNumberWithSpaces(mealsPrice)} сум</Typography>
								<Typography fontSize={18}>{t("delivery")} {delivery?.price !== 0 ? `${formatNumberWithSpaces(delivery?.price)} ${t('currency')}` : t('free')}</Typography>
								{promocode && <Typography fontSize={18}>{t("promocode")} -{formatNumberWithSpaces(promocode?.sum)} {t('currency')}</Typography>}
								<Typography fontSize={20} fontWeight={'bold'} >{t("total")} {formatNumberWithSpaces(priceWithDelivery)}</Typography>
							</Box>
						</CardContent>
						<CardActions>
							<Button
								fullWidth
								variant={'contained'}
								sx={{color: 'white', mb:1}}
								size={'large'}
								onClick={submitOrder}
							>
								{t("confirmOrder")}
							</Button>
						</CardActions>
					</Card>
				</Box>
			</Box>
			<Dialog open={promoDialogOpen} onClose={() => setPromoDialogOpen(false)} maxWidth="xs" fullWidth>
				<DialogTitle>{t("enterPromoTitle")}</DialogTitle>
				<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
					{promoError && <Alert severity="error">{promoError}</Alert>}
					{promocode && (
						<Alert severity="success">
							Промокод применен: -{formatNumberWithSpaces(promocode.sum)} {t("currency")}
						</Alert>
					)}

					<TextField
						label="Промокод"
						variant="outlined"
						value={promoInput}
						onChange={(e) => setPromoInput(e.target.value)}
						fullWidth
					/>

					<Button
						variant="contained"
						onClick={async () => {
							setPromoError(null);
							setPromocode(null);
							try {
								const res = await getPromoInfo({ promo_code: promoInput }).unwrap();
								if ('code' in res && totalPrice >= res.min_order_sum) {
									setPromocode(res);
									setPromoDialogOpen(false);
								} else if ('code' in res && totalPrice < res.min_order_sum) {
									setPromoError(`${t("promoOrderMinError")} ${formatNumberWithSpaces(res.min_order_sum)} ${t("currency")}`);
								}
							} catch (error: any) {
								if (error?.promo_code?.[0]) {
									setPromoError(error.promo_code[0]);
								} else {
									setPromoError(t("promoApplyError"));
								}
							}
						}}
					>
						{t("apply")}
					</Button>
				</DialogContent>
			</Dialog>


			{/*card-dialog*/}
			<Dialog open={paymentDialogOpen} onClose={() => setPaymentDialogOpen(false)} maxWidth="xs" fullWidth>
				<DialogTitle>{t("selectPaymentMethod")}</DialogTitle>
				<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
					<Button

						onClick={() => {
							handlePaymentChange('cash')
							setPaymentDialogOpen(false)
						}}
						sx={
							{
								p:2,
								border:`2px solid ${'cash' === pamentType ? '#19AF51' : '#eee'}`,
								borderRadius:'12px',
								cursor:'pointer',
								display:'flex',
								alignItems:'center',
								gap:2
							}
						}
					>
						<GiTakeMyMoney size={24} />
						<Typography variant="subtitle1">{t("cash")}</Typography>

					</Button>
					{!institution?.payment_method?.payme && <Typography fontSize={14} color={'error'} >{t("cardNotSupported")}</Typography>}
					{cards && cards?.data?.map(item => (
						<Button
							disabled={!institution?.payment_method?.payme}
							key={item.id}
							onClick={() => {
								handlePaymentChange({id:item.id, card:item.hidden_number})
								setPaymentDialogOpen(false)
							}}
							sx={
								{
									p:2,
									border: `2px solid ${
										typeof pamentType === 'object' && item.id === pamentType.id ? '#19AF51' : '#eee'
									}`,
									borderRadius:'12px',
									cursor:'pointer',
									display:'flex',
									alignItems:'center',
									gap:2
								}
							}
						>
							<IoCardOutline size={24} />
							<Typography variant="subtitle1">{item?.hidden_number}</Typography>
						</Button>
					))}
					<Button
						disabled={!institution?.payment_method?.payme}
						onClick={() =>  setAddCardDialogOpen(true)}
						variant="outlined"
						sx={
							{
								borderRadius:'12px',
							}
						}
					>
						<MdAdd size={24} />
						<Typography variant="subtitle1">{t("addCard")}</Typography>

					</Button>
				</DialogContent>
			</Dialog>
			<AddCardDialog open={addCardDialogOpen} onClose={() =>  setAddCardDialogOpen(false)} />
			<AddAddressDialog open={addAddressDialogOpen} close={() => setAddAddressDialogOpen(false)}/>
		</Box>
	);
};


export default Cart;