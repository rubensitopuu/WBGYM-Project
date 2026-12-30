import { cookies } from 'next/headers';
import { isSameOrigin, loginMember, setSessionCookie, validateLogin } from '../../../../src/lib/auth.js';

export const runtime = 'nodejs';

export async function POST(request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: 'Permintaan tidak diizinkan.' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ error: 'Format data tidak valid.' }, { status: 400 });
  }

  const { email, password } = body;
  const errors = validateLogin({ email, password });
  if (Object.keys(errors).length) {
    return Response.json({ error: 'Email dan password wajib diisi.', errors }, { status: 422 });
  }

  try {
    const result = await loginMember({ email, password });
    if (!result) {
      return Response.json({ error: 'Email atau password tidak cocok.' }, { status: 401 });
    }

    const cookieStore = await cookies();
    setSessionCookie(cookieStore, result.token, result.expiresAt);
    return Response.json({ member: result.member });
  } catch (error) {
    console.error('Unable to log in WBGYM member:', error.message);
    return Response.json({ error: 'Login belum dapat diproses. Coba lagi sebentar.' }, { status: 503 });
  }
}
