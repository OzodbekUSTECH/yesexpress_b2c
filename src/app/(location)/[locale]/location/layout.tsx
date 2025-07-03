import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import '@/src/app/globals.css';
import { Geist, Geist_Mono } from 'next/font/google';
import { getMessages, getLocale } from 'next-intl/server';
import Providers from "@/src/app/[locale]/providers";
import { Toaster } from "react-hot-toast";
import RouteLoader from "@/src/components/app/RouteLoader";

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export default async function LocationLayout({
												 children,
											 }: {
	children: React.ReactNode;
}) {
	const locale = await getLocale(); // ✅ Correct and safe way

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const messages = await getMessages({ locale }); // ✅ Load messages for this locale

	return (
		<html lang={locale}>
		<body className={`${geistSans.variable} ${geistMono.variable}`}>
		<Providers locale={locale} messages={messages}>
			<Toaster />
			<RouteLoader />
			{children}
		</Providers>
		</body>
		</html>
	);
}
