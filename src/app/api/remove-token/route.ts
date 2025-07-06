import { cookies } from 'next/headers';

export async function POST() {
	// Overwrite the cookie with an expired date to remove it
	(await cookies()).set('access_token', '', {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'strict',
		path: '/',
		expires: new Date(0), // Expire it immediately
	});

	return new Response(JSON.stringify({ success: true }), { status: 200 });
}
