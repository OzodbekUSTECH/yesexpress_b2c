import { cookies } from 'next/headers';

export async function POST(req: Request) {
	const { token } = await req.json();

	if (!token) {
		return new Response(JSON.stringify({ error: 'Token missing' }), { status: 400 });
	}

	cookies().set('access_token', token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'strict',
		path: '/',
	});

	return new Response(JSON.stringify({ success: true }), { status: 200 });
}