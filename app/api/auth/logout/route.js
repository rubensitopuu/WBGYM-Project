import { cookies } from 'next/headers';
import { clearSessionCookie, isSameOrigin, readSessionToken, revokeSession } from '../../../../src/lib/auth.js';

export const runtime = 'nodejs';

export async function POST(request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: 'Permintaan tidak diizinkan.' }, { status: 403 });
  }

  try {
    await revokeSession(readSessionToken(request));
    const cookieStore = await cookies();
    clearSessionCookie(cookieStore);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Unable to log out WBGYM member:', error.message);
    return Response.json({ error: 'Logout belum dapat diproses.' }, { status: 503 });
  }
}
