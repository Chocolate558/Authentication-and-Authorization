import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const PUBLIC_PATHS = ['/login', '/signup', '/'];
const PROTECTED_PATHS = ['/dashboard'];

export default async function(req: NextRequest) {
  const token = req.cookies.get("refreshToken")?.value;
  const tokenCheck = token ? await checkValidToken(token) : { valid : false };
  const { pathname } = req.nextUrl;
  

  if (PROTECTED_PATHS.some(path => pathname.startsWith(path)) && !tokenCheck.valid) {
    return NextResponse.redirect(new URL('/auth/signup', req.url));
  }

  if (PUBLIC_PATHS.includes(pathname) && tokenCheck.valid) {
    return NextResponse.redirect(new URL(`/dashboard/${tokenCheck.uuid}`, req.url));
  }

  return NextResponse.next();
}

async function checkValidToken(token: String) {
  try {
    const res = await fetch('http://localhost:5000/api/auth/refreshAccessToken', {
      method: "POST",
      headers: {
        cookie: `refreshToken=${token}`,
      },
      cache: 'no-store'
    });

    if (res.ok) {
      const data = await res.json();
      //setAccessToken(data.accessToken);
      // Optionally: log or verify accessToken
      return data
    }

    return { valid: false};
  } catch (err) {
    console.error("Token validation failed:", err);
    return { valid: false};
  }
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico).*)'],
};