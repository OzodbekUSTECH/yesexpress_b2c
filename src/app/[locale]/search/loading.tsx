
import { Box, Container, Skeleton } from '@mui/material';

export default function Loading() {
	return (
		<Box sx={{ mt: '100px' }}>
			<Container>
				{[...Array(3)].map((_, index) => (
					<Box key={index} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
						{/* Institution Header */}
						<Box
							sx={{
								display: 'flex',
								gap: 1,
								alignItems: 'center',
							}}
						>
							<Skeleton variant="rounded" width={96} height={96} />
							<Box sx={{ flexGrow: 1 }}>
								<Skeleton variant="text" width={200} height={32} />
								<Skeleton variant="text" width={150} height={24} />
							</Box>
						</Box>

						{/* Product Grid Skeletons */}
						<Box
							sx={{
								display: 'grid',
								gap: 2,
								gridTemplateColumns: {
									xs: 'repeat(1, 1fr)',
									sm: 'repeat(2, 1fr)',
									md: 'repeat(3, 1fr)',
									xl: 'repeat(4, 1fr)',
								},
							}}
						>
							{[...Array(4)].map((_, idx) => (
								<Box key={idx} sx={{ borderRadius: 2, p: 1, border: '1px solid #eee' }}>
									<Skeleton variant="rectangular" height={140} sx={{ borderRadius: 2 }} />
									<Skeleton variant="text" height={28} width="80%" sx={{ mt: 1 }} />
									<Skeleton variant="text" height={24} width="60%" />
								</Box>
							))}
						</Box>
					</Box>
				))}
			</Container>
		</Box>
	);
}
