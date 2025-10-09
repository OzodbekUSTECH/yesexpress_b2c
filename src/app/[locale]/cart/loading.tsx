import { Box, Container, Skeleton, Stack } from '@mui/material';

function CartPageSkeleton() {
	return (
		<Box>
			<Container maxWidth="lg">
				<Stack spacing={2} py={4}>
					{/* Page Title */}
					<Skeleton variant="text" width={200} height={40} />

					<Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
						{/* Left Section Skeleton */}
						<Box
							flex={1}
							p={2}
							border={1}
							borderColor="divider"
							borderRadius={2}
						>
							<Stack spacing={3}>
								<Skeleton variant="rounded" height={60} />
								<Skeleton variant="rounded" height={50} />
								<Skeleton variant="rounded" height={100} />
								{[...Array(3)].map((_, i) => (
									<Skeleton key={i} variant="rounded" height={80} />
								))}
							</Stack>
						</Box>

						{/* Right Section Skeleton (Cart Summary) */}
						<Box minWidth={{ md: 340 }} mt={{ xs: 2, md: 0 }}>
							<Skeleton variant="rounded" height={300} />
						</Box>
					</Stack>
				</Stack>
			</Container>
		</Box>
	);
}

export default CartPageSkeleton;
