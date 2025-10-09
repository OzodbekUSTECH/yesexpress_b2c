'use client';

import { Skeleton } from '@mui/material';

export default function HomeSkeleton() {
	return (
		<main className="mt-30">
			<div className="container mx-auto px-8 space-y-4 max-md:px-2">

				{/* StoryBar Skeleton */}
				<div className="flex gap-4 overflow-x-auto">
					{Array.from({ length: 6 }).map((_, idx) => (
						<div key={idx} className="flex flex-col items-center">
							<Skeleton variant="circular" width={64} height={64} />
						</div>
					))}
				</div>

				{/* BannerSlider Skeleton */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{Array.from({ length: 4 }).map((_, idx) => (
						<Skeleton key={idx} variant="rectangular" height={200} className="w-full rounded-lg" />
					))}
				</div>

				{/* Slider Skeleton */}
				<div className="max-md:hidden space-y-2">
					<Skeleton variant="rectangular" width={200} height={32} />
					<div className="flex gap-4">
						{Array.from({ length: 4 }).map((_, idx) => (
							<Skeleton key={idx} variant="rectangular" height={200} width={250} className="rounded-lg" />
						))}
					</div>
				</div>

				{/* InstitutionsSection Skeleton */}
				<div className="space-y-4">
					<Skeleton variant="rectangular" width={200} height={32} />

					{/* FilterPanel skeleton */}
					<div className="flex flex-wrap gap-2">
						{Array.from({ length: 5 }).map((_, idx) => (
							<Skeleton key={idx} variant="rounded" width={100} height={36} />
						))}
					</div>

					{/* Restaurant list skeleton */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{Array.from({ length: 6 }).map((_, idx) => (
							<Skeleton key={idx} variant="rectangular" height={200} className="rounded-lg" />
						))}
					</div>
				</div>

			</div>
		</main>
	);
}
