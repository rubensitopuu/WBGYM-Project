import { getMemberFromSession, readSessionToken } from '../../../../src/lib/auth.js';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    const member = await getMemberFromSession(readSessionToken(request));
    if (!member) return Response.json({ error: 'Silakan login terlebih dahulu.' }, { status: 401 });
    return Response.json({ member }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Unable to load WBGYM member session:', error.message);
    return Response.json({ error: 'Profil belum dapat dimuat.' }, { status: 503 });
  }
}
