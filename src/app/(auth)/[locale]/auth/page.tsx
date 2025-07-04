'use client';

import LogInForm from "@/src/components/authorization/LogInForm";

const Page = () => {
	return (
		<>
			{/* Background image */}
			<div className="absolute inset-0 -z-10">
				<img
					src="/auth-bg.jpg"
					alt="auth-bg"
					className="object-cover w-screen h-screen"
				/>
			</div>

			{/* Main content */}
			<div className="flex items-center justify-center min-h-screen px-5">
				<LogInForm />
			</div>
		</>
	);
};

export default Page;