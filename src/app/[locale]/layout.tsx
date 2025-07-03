import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import '../globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { getLocale, getMessages } from 'next-intl/server';
import Providers from './providers';
import Header from "@/src/components/header/desktop/Header";
import { Toaster } from "react-hot-toast";
import RouteLoader from "@/src/components/app/RouteLoader";

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Yes Express!',
	description: 'Закажите еду быстро и вкусно!',
};

// ✅ This remains correct
export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

// ✅ Fix: remove `params` from Props since we use `getLocale()`
type Props = {
	children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
	const locale = await getLocale(); // ✅ Safe way to get the locale

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const messages = await getMessages({ locale }); // ✅ Also safe

	return (
		<html lang={locale}>
		<body className={`${geistSans.variable} ${geistMono.variable}`}>
		<Providers locale={locale} messages={messages}>
			<Toaster />
			<RouteLoader />
			<Header />
			{children}
		</Providers>
		</body>
		</html>
	);
}
