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
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addAddress } from '@/src/lib/store/features/addressSlice';
import { useRouter } from 'next/navigation';

type FormData = {
	name: string;
	street_name: string;
	latitude: number;
	longitude: number;
};

export default function MapPage() {
	const [coords, setCoords] = useState<[number, number] | null>(null);
	const [mapCenter, setMapCenter] = useState<[number, number]>([66.997333, 39.654631]);
	const [streetName, setStreetName] = useState('');
	const [open, setOpen] = useState(false);

	const dispatch = useDispatch();
	const router = useRouter();

	const { register, handleSubmit, reset, setValue } = useForm<FormData>();

	// Get user's current location and center map
	useEffect(() => {
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(async (position) => {
				const lat = position.coords.latitude;
				const lng = position.coords.longitude;
				setMapCenter([lat, lng]);

				const geocodeResponse = await fetch(
					`https://geocode-maps.yandex.ru/1.x/?format=json&apikey=YOUR_YANDEX_API_KEY&geocode=${lng},${lat}`
				);
				const data = await geocodeResponse.json();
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

		// Reverse geocode
		const geocodeResponse = await fetch(
			`https://geocode-maps.yandex.ru/1.x/?format=json&apikey=98dc8251-27bd-41ea-bf87-f134de6369d1&geocode=${lng},${lat}`
		);
		const data = await geocodeResponse.json();
		const name =
			data.response.GeoObjectCollection.featureMember[0]?.GeoObject?.metaDataProperty
				?.GeocoderMetaData?.Address?.formatted || 'Unknown Street';

		setStreetName(name);

		// Set form values
		setValue('latitude', lat);
		setValue('longitude', lng);
		setValue('street_name', name);

		setOpen(true);
	};

	const onSubmit = (data: FormData) => {
		dispatch(addAddress(data)); // Save to Redux and localStorage
		setOpen(false);
		reset();
		router.push("/"); // Navigate to homepage
	};

	return (
		<div style={{ height: '100vh', width: '100%' }}>
			<YMaps query={{ apikey: 'YOUR_YANDEX_API_KEY' }}>
				<Map
					defaultState={{ center: mapCenter, zoom: 12 }}
					state={{ center: mapCenter, zoom: 12 }}
					width="100%"
					height="100%"
					onClick={handleMapClick}
				>
					{coords && <Placemark geometry={coords} />}
				</Map>
			</YMaps>

			<Dialog open={open} onClose={() => setOpen(false)} fullWidth>
				<DialogTitle>Location Form</DialogTitle>
				<form onSubmit={handleSubmit(onSubmit)}>
					<DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1}}>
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
						{coords && (
							<>
								<input type="hidden" {...register('latitude')} value={coords[0]} />
								<input type="hidden" {...register('longitude')} value={coords[1]} />
							</>
						)}
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setOpen(false)}>Отменить</Button>
						<Button type="submit" variant="contained">Сохранить</Button>
					</DialogActions>
				</form>
			</Dialog>
		</div>
	);
}
