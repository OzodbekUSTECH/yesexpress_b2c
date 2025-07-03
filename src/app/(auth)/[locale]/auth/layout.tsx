// src/app/[locale]/layout.tsx
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import '@/src/app/globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Toaster } from "react-hot-toast";
import { ProvidersWrapper } from './provoderWrapper';
import RouteLoader from "@/src/components/app/RouteLoader";

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Yes Express!',
	description: 'Закажите еду быстро и вкусно!',
};

// ✅ Mark this as async
export default async function LocaleLayout({
											   children
										   }: {
	children: React.ReactNode;
}) {
	// ✅ Safely resolve locale from next-intl
	const locale = await getLocale();

	// ✅ Fallback if invalid locale
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}


	return (
		<html lang={locale}>
		<body className={`${geistSans.variable} ${geistMono.variable}`}>
		<ProvidersWrapper locale={locale}>
			<Toaster />
			<RouteLoader />
			{children}
		</ProvidersWrapper>
		</body>
		</html>
	);
}
