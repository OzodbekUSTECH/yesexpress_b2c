'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

NProgress.configure({ showSpinner: false });

export default function RouteLoader() {
	const pathname = usePathname();

	useEffect(() => {
		let timeout: NodeJS.Timeout;

		const start = () => {
			timeout = setTimeout(() => NProgress.start(), 100); // slight delay to avoid flicker
		};

		const done = () => {
			clearTimeout(timeout);
			NProgress.done();
		};

		start();
		return () => done();
	}, [pathname]);

	return null;
}