'use client';

import LogInForm from "@/src/components/authorization/LogInForm";
import Image from "next/image";

const Page = () => {
	return (
		<>
			{/* Background image */}
			<div className="absolute inset-0 -z-10">
				<Image
					src="/auth-bg.jpg"
					alt="auth-bg"
					fill
					className="object-cover"
					priority // optional: loads the image faster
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