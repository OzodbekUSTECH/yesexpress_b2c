'use client';

import { Box, Container, Skeleton, Stack, useMediaQuery } from '@mui/material';

export default function Loading() {
	const isMobile = useMediaQuery('(max-width:1024px)');

	return (
		<Box sx={{ bgcolor: 'grey.100', minHeight: '100vh' }}>
			{/* Mobile Category Selector */}
			{isMobile && (
				<Box
					sx={{
						position: 'fixed',
						top: 72,
						left: 0,
						right: 0,
						zIndex: 30,
						bgcolor: 'white',
						px: 2,
						py: 1.5,
						boxShadow: 1,
						display: 'flex',
						gap: 1,
						overflowX: 'auto',
					}}
				>
					{Array.from({ length: 5 }).map((_, i) => (
						<Skeleton key={i} variant="rounded" width={100} height={36} />
					))}
				</Box>
			)}

			<Container sx={{ pt: isMobile ? 14 : 8, display: 'flex', gap: 5 }}>
				{/* Sidebar */}
				{!isMobile && (
					<Box sx={{ width: 220 }}>
						<Stack spacing={2}>
							<Skeleton variant="text" width="60%" height={30} />
							{Array.from({ length: 6 }).map((_, i) => (
								<Skeleton key={i} variant="rounded" height={30} />
							))}
						</Stack>
					</Box>
				)}

				{/* Main Content */}
				<Box sx={{ flexGrow: 1, pb: 10 }}>
					{/* Header Image Skeleton */}
					<Box
						sx={{
							position: 'relative',
							width: '100%',
							height: isMobile ? 300 : 380,
							borderRadius: 3,
							overflow: 'hidden',
							mb: 4,
						}}
					>
						<Skeleton variant="rectangular" width="100%" height="100%" />
						<Box
							sx={{
								position: 'absolute',
								bottom: 20,
								left: 20,
								color: 'white',
							}}
						>
							<Skeleton variant="text" width={250} height={50} />
							<Stack direction="row" spacing={2} mt={2}>
								<Skeleton variant="circular" width={40} height={40} />
								<Skeleton variant="circular" width={40} height={40} />
								<Skeleton variant="circular" width={40} height={40} />
							</Stack>
						</Box>
					</Box>

					{/* Menu Sections Skeleton */}
					{Array.from({ length: 3 }).map((_, catIndex) => (
						<Box key={catIndex} sx={{ mb: 6, width:'100%' }}>
							<Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
							<Box display={'flex'} flexWrap={'wrap'} gap={2} width={'100%'}>
								{Array.from({ length: isMobile ? 4 : 8 }).map((_, i) => (
									<Box width={'30%'} key={i}>
										<Stack spacing={1}>
											<Skeleton variant="rounded" height={140} />
											<Skeleton variant="text" width="80%" />
											<Skeleton variant="text" width="60%" />
										</Stack>
									</Box>
								))}
							</Box>
						</Box>
					))}
				</Box>
			</Container>
		</Box>
	);
}
