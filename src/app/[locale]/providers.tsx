// src/app/[locale]/providers.tsx
'use client';

import { Provider } from 'react-redux';
import { store } from '@/src/lib/store/store';
import { NextIntlClientProvider } from 'next-intl';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import theme from "@/src/theme";
import { ThemeProvider } from '@mui/material/styles';
import LoaderWrapper from "@/src/components/app/LoadingScreen";
import 'swiper/css';

interface Props {
	children: React.ReactNode;
	locale: string;
	messages: any;
}

export default function Providers({ children, locale, messages }: Props) {
	return (
		<Provider store={store}>
			<AppRouterCacheProvider>
				<ThemeProvider theme={theme}>
					<NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Tashkent">
						<LoaderWrapper>
							{children}
						</LoaderWrapper>
					</NextIntlClientProvider>
				</ThemeProvider>
			</AppRouterCacheProvider>
		</Provider>
	);
}
