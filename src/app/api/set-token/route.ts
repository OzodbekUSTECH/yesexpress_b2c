import { cookies } from 'next/headers';

export async function POST(req: Request) {
	const token = await req.json();

	if (!token) {
		return new Response(JSON.stringify({ error: 'Token missing' }), { status: 400 });
	}

	// Set expiration far in the future (e.g., 100 years from now)
	const farFuture = new Date();
	farFuture.setFullYear(farFuture.getFullYear() + 100);

	(await cookies()).set('details', JSON.stringify(token), {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'strict',
		path: '/',
		expires: farFuture, // Set expiration here
	});

	return new Response(JSON.stringify({ success: true }), { status: 200 });
}
