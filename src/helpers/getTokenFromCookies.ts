import { cookies } from 'next/headers';
import { cookieToken } from '@/src/types';

export async function getTokenFromCookie(): Promise<cookieToken> {
	const store = await cookies();
	const data = store.get('details')?.value || null;

	if (data != null) {
		const value = JSON.parse(data)
		return {
			data: value,
			auth: !!value.token,
		};
	}

	return {
		data: null,
		auth: false,
	};
}