// src/app/[locale]/layout.tsx
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import '../globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { getMessages } from 'next-intl/server';
import Providers from './providers';
import Header from "@/src/components/header/desktop/Header";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Yes Express!',
	description: 'Закажите еду быстро и вкусно!',
};

export default async function RootLayout(props: {
	children: React.ReactNode;
	params: { locale: string };
}) {
	const { children, params } = props;
	const locale = params.locale;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const messages = await getMessages();

	return (
		<html lang={locale}>
		<body className={`${geistSans.variable} ${geistMono.variable}`}>
		<Providers locale={locale} messages={messages}>
			<Toaster />
			<Header />
			{children}
		</Providers>
		</body>
		</html>
	);
}
