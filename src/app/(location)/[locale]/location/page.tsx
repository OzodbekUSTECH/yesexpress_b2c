'use client';

import React, { useEffect, useState } from 'react';
import {
	YMaps,
	Map,
	Placemark
} from '@pbe/react-yandex-maps';
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	Button,
	TextField,
	Box,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useAddUserAddressMutation } from '@/src/lib/store/slices/UserSlice';
import { addressType } from '@/src/types';

type FormData = {
	name: string;
	street_name: string;
	latitude: number;
	longitude: number;
	flat_number: number;
	floor: number;
};

export default function MapPage() {
	const [coords, setCoords] = useState<[number, number] | null>(null);
	const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
	const [streetName, setStreetName] = useState('');
	const [open, setOpen] = useState(false);
	const [isClient, setIsClient] = useState(false);
	const [addAddress] = useAddUserAddressMutation();

	const router = useRouter();

	const { register, handleSubmit, reset, setValue } = useForm<FormData>();

	// Prevent hydration mismatch by detecting client
	useEffect(() => {
		setIsClient(true);
	}, []);

	// Get user's current location and set map center
	useEffect(() => {
		if (typeof window !== 'undefined' && navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(async (position) => {
				const lat = position.coords.latitude;
				const lng = position.coords.longitude;
				setMapCenter([lat, lng]);

				const res = await fetch(
					`https://geocode-maps.yandex.ru/1.x/?format=json&apikey=98dc8251-27bd-41ea-bf87-f134de6369d1&geocode=${lng},${lat}`
				);
				const data = await res.json();
				const name =
					data.response.GeoObjectCollection.featureMember[0]?.GeoObject?.metaDataProperty
						?.GeocoderMetaData?.Address?.formatted || 'Unknown Street';

				console.log('Auto-detected location:', { lat, lng, name });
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
		setOpen(true);
	};

	const onSubmit = (data: addressType) => {
		addAddress(data);
		setOpen(false);
		reset();
		router.push('/');
	};

	return (
		<div style={{ height: '100vh', width: '100%' }}>
			{isClient && mapCenter && (
				<YMaps query={{ apikey: '98dc8251-27bd-41ea-bf87-f134de6369d1' }}>
					<Map
						state={{ center: mapCenter, zoom: 12 }}
						width="100%"
						height="100%"
						onClick={handleMapClick}
					>
						{coords && <Placemark geometry={coords} />}
					</Map>
				</YMaps>
			)}

			<Dialog open={open} onClose={() => setOpen(false)} fullWidth>
				<DialogTitle>Location Form</DialogTitle>
				<form onSubmit={handleSubmit(onSubmit)}>
					<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
						<TextField
							label="Название"
							{...register('name', { required: true })}
							fullWidth
						/>
						<TextField
							label="Улица"
							{...register('street_name')}
							fullWidth
							value={streetName}
							onChange={(e) => setStreetName(e.target.value)}
						/>
						<Box sx={{ display: 'flex', gap: '10px' }}>
							<TextField label="Этаж" {...register('floor')} fullWidth />
							<TextField label="Дом" {...register('flat_number')} fullWidth />
						</Box>
						{coords && (
							<>
								<input type="hidden" {...register('latitude')} value={coords[0]} />
								<input type="hidden" {...register('longitude')} value={coords[1]} />
							</>
						)}
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setOpen(false)}>Отменить</Button>
						<Button type="submit" variant="contained">
							Сохранить
						</Button>
					</DialogActions>
				</form>
			</Dialog>
		</div>
	);
}
