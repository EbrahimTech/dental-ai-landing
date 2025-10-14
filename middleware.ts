import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// شغّل الـ middleware فقط على الجذر "/"
export const config = { matcher: ['/'] };

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // لو على الجذر → مرة واحدة نحو /ar
  if (pathname === '/' || pathname === '') {
    const url = req.nextUrl.clone();
    url.pathname = '/ar';
    return NextResponse.redirect(url);
  }
  // لن يصل التنفيذ هنا غالبًا لأننا نحصر المطابقة على '/'
  return NextResponse.next();
}
