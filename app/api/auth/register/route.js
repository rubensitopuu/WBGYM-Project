import { cookies } from 'next/headers';
import { isSameOrigin, registerMember, setSessionCookie, validateRegistration } from '../../../../src/lib/auth.js';

export const runtime = 'nodejs';

export async function POST(request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: 'Permintaan tidak diizinkan.' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ error: 'Format data tidak valid.' }, { status: 400 });
  }

  const { fullName, email, password } = body;
  const errors = validateRegistration({ fullName, email, password });
  if (Object.keys(errors).length) {
    return Response.json({ error: 'Periksa kembali data pendaftaran.', errors }, { status: 422 });
  }

  try {
    const result = await registerMember({ fullName, email, password });
    const cookieStore = await cookies();
    setSessionCookie(cookieStore, result.token, result.expiresAt);
    return Response.json({ member: result.member }, { status: 201 });
  } catch (error) {
    if (error.code === '23505') {
      return Response.json({ error: 'Email tersebut sudah terdaftar.' }, { status: 409 });
    }
    console.error('Unable to register WBGYM member:', error.message);
    return Response.json({ error: 'Pendaftaran belum dapat diproses. Coba lagi sebentar.' }, { status: 503 });
  }
}
