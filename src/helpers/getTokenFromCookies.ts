import { cookies } from 'next/headers';
import { cookieToken } from '@/src/types';

export async function getTokenFromCookie(): Promise<cookieToken> {
	const store = await cookies();
	const token = store.get('access_token')?.value || null;

	return {
		token,
		auth: !!token,
	};
}