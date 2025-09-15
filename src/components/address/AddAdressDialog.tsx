'use client';

import React, { useEffect, useState } from 'react';
import {
	YMaps,
	Map,
	Placemark,
} from '@pbe/react-yandex-maps';
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	Button,
	TextField,
	Box,
	CircularProgress,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useAddUserAddressMutation } from '@/src/lib/store/slices/UserSlice';
import { useRouter } from 'next/navigation';

type FormData = {
	name: string;
	street_name: string;
	latitude: number;
	longitude: number;
	flat_number: number;
	floor: number;
};

interface Props {
	open: boolean;
	close: () => void;
}

const AddAddressDialog = ({ open, close }: Props) => {
	const [coords, setCoords] = useState<[number, number] | null>(null);
	const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
	const [streetName, setStreetName] = useState('');
	const [isClient, setIsClient] = useState(false);

	const [addAddress] = useAddUserAddressMutation();
	const router = useRouter();
	const { register, handleSubmit, reset, setValue } = useForm<FormData>();

	useEffect(() => {
		setIsClient(true);
	}, []);

	useEffect(() => {
		if (typeof window !== 'undefined' && navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(async (position) => {
				const lat = position.coords.latitude;
				const lng = position.coords.longitude;
				setMapCenter([lat, lng]);
			});
		}
	}, []);

	const handleMapClick = async (e: any) => {
		const lat = e.get('coords')[0];
		const lng = e.get('coords')[1];
		setCoords([lat, lng]);

		const res = await fetch(
			`https://geocode-maps.yandex.ru/1.x/?format=json&apikey=98dc8251-27bd-41ea-bf87-f134de6369d1&geocode=${lng},${lat}`
		);
		const data = await res.json();
		const name =
			data.response.GeoObjectCollection.featureMember[0]?.GeoObject?.metaDataProperty
				?.GeocoderMetaData?.Address?.formatted || 'Unknown Street';

		setStreetName(name);
		setValue('latitude', lat);
		setValue('longitude', lng);
		setValue('street_name', name);
	};

	const onSubmit = async (data: FormData) => {
		await addAddress({...data, region: 1});
		reset();
		setCoords(null);
		setStreetName('');
		close();
		router.push('/');
	};

	return (
		<Dialog open={open} onClose={close} fullWidth maxWidth="sm">
			<DialogTitle>Выберите адрес</DialogTitle>
			<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
				<Box sx={{ height: 300, width: '100%', mb: 2 }}>
					{isClient && mapCenter ? (
						<YMaps query={{
							apikey: '98dc8251-27bd-41ea-bf87-f134de6369d1',
							lang: 'ru_RU',
							load: 'package.full',
						}}>
							<Map
								state={{ center: mapCenter, zoom: 12 }}
								width="100%"
								height="100%"
								onClick={handleMapClick}
								modules={['multiRouter.MultiRoute']}
							>
								<Placemark
									geometry={mapCenter}
									options={{
										iconLayout: "default#image",              // enable custom image
										iconImageHref: "/user.png",  // path to your image
										iconImageSize: [40, 40],                  // size of the icon [width, height]
										iconImageOffset: [-20, -20],              // offsets so the image is centered
									}}
								/>
								{coords && <Placemark geometry={coords} />}
							</Map>
						</YMaps>
					) : (
						<Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
							<CircularProgress />
						</Box>
					)}
				</Box>

				<form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col gap-4'}>
					<TextField label="Название" {...register('name', { required: true })} fullWidth />
					<TextField
						label="Улица"
						{...register('street_name')}
						fullWidth
						value={streetName}
						onChange={(e) => setStreetName(e.target.value)}
					/>
					<Box sx={{ display: 'flex', gap: 2 }}>
						<TextField type={'number'} defaultValue={0} label="Этаж" {...register('floor')} fullWidth />
						<TextField label="Дом" {...register('flat_number')} fullWidth />
					</Box>
					{coords && (
						<>
							<input type="hidden" {...register('latitude')} value={coords[0]} />
							<input type="hidden" {...register('longitude')} value={coords[1]} />
						</>
					)}
					<DialogActions sx={{ px: 0, mt: 2 }}>
						<Button onClick={close}>Отменить</Button>
						<Button type="submit" variant="contained">Сохранить</Button>
					</DialogActions>
				</form>
			</DialogContent>
		</Dialog>
	);
};

export default AddAddressDialog;
