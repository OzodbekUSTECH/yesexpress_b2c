// src/components/common/RouteLoader.tsx
'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/src/lib/store/store';
import { motion } from 'framer-motion';

export default function RouteLoader() {
	const isLoading = useSelector((state: RootState) => state.loader.isLoading);

	if (!isLoading) return null;

	return (
		<div className="fixed top-0 left-0 w-full h-full bg-white z-[9999] flex items-center justify-center">
			<motion.img
				src="/logo.png"
				alt="Loading..."
				className="w-28 h-28"
				animate={{ scale: [1, 1.5, 1] }}
				transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
			/>
		</div>
	);
}
