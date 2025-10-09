'use client';
import Image from 'next/image'

const Page = () => {
	return (
		<>
			{/* Background image */}
			<div className="absolute inset-0 -z-10">
				<Image
					fill
					src="/auth-bg.jpg"
					alt="auth-bg"
				/>
			</div>

			{/* Main content */}
			<div className="flex items-center justify-center min-h-screen px-5">

			</div>
		</>
	);
};

export default Page;