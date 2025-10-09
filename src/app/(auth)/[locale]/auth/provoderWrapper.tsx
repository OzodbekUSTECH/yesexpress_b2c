// src/app/[locale]/providers-wrapper.tsx

import { getMessages } from 'next-intl/server';
import Providers from "@/src/app/[locale]/providers";

export async function ProvidersWrapper({
										   children,
										   locale,
									   }: {
	children: React.ReactNode;
	locale: string;
}) {
	const messages = await getMessages({ locale });

	return (
		<Providers locale={locale} messages={messages}>
			{children}
		</Providers>
	);
}
