import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale } from '@/src/i18n/config'

function getLocale(request: NextRequest): string {
	const acceptLang = request.headers.get('accept-language') || ''
	const preferred = acceptLang
		.split(',')
		.map(str => str.split(';')[0].trim().toLowerCase())

	return preferred.find(l => locales.includes(l as never)) || defaultLocale
}

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	const pathnameHasLocale = locales.some(
		locale => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
	)

	if (pathnameHasLocale) return

	const locale = getLocale(request)
	const url = request.nextUrl.clone()
	url.pathname = `/${locale}${pathname}`
	return NextResponse.redirect(url)
}

export const config = {
	matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)']
}