// app/orders/[slug]/loading.tsx

import {
	Box,
	Card,
	CardContent,
	CardHeader,
	Skeleton,
} from '@mui/material';
import React from 'react';

const OrderSkeleton = () => {
	return (
		<Box sx={{ display: 'flex', justifyContent: 'center', pt: { xs: 8, lg: 15 }, px: { xs: 2, lg: 20 } }}>
			<Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 4, maxWidth: '1040px', width: '100%' }}>
				{/* Left side: Map Skeleton */}
				<Card sx={{ p: { lg: 2, xs: 1 }, flex: 1 }}>
					<CardHeader
						title={<Skeleton variant="text" width="50%" height={32} />}
					/>
					<CardContent>
						<Skeleton variant="rectangular" width="100%" height={400} sx={{ borderRadius: 2 }} />
					</CardContent>
				</Card>

				{/* Right side: Details Skeleton */}
				<Card sx={{ p: 2, flex: 1, maxWidth: { xs: '100%', lg: '30%' } }}>
					<CardHeader
						title={<Skeleton variant="text" width="40%" height={28} />}
					/>
					<CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
						<Skeleton variant="text" width="80%" height={24} />
						<Skeleton variant="text" width="90%" height={24} />
						<Skeleton variant="text" width="75%" height={24} />
						<Skeleton variant="text" width="60%" height={24} />
					</CardContent>
				</Card>
			</Box>
		</Box>
	);
};

export default OrderSkeleton;
