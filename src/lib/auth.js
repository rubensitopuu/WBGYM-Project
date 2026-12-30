import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { getPool, query } from './db.js';

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = 'wbgym_session';
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30;
const PASSWORD_KEY_BYTES = 64;

export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

export function validateRegistration({ fullName, email, password }) {
  const errors = {};

  if (typeof fullName !== 'string' || fullName.trim().length < 2 || fullName.trim().length > 120) {
    errors.fullName = 'Nama harus berisi 2–120 karakter.';
  }

  if (typeof email !== 'string' || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    errors.password = 'Password harus berisi 8–128 karakter.';
  }

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (typeof email !== 'string' || !email.trim()) errors.email = 'Email wajib diisi.';
  if (typeof password !== 'string' || !password) errors.password = 'Password wajib diisi.';
  return errors;
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = await scrypt(password, salt, PASSWORD_KEY_BYTES);
  return `scrypt$${salt}$${derivedKey.toString('hex')}`;
}

export async function verifyPassword(password, storedHash) {
  const [algorithm, salt, keyHex] = storedHash.split('$');
  if (algorithm !== 'scrypt' || !salt || !keyHex) return false;

  const expectedKey = Buffer.from(keyHex, 'hex');
  if (expectedKey.length !== PASSWORD_KEY_BYTES) return false;

  const suppliedKey = await scrypt(password, salt, expectedKey.length);
  return timingSafeEqual(expectedKey, suppliedKey);
}

function hashSessionToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

async function createSession(client, memberId) {
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);
  await client.query(
    'INSERT INTO member_sessions (member_id, token_hash, expires_at) VALUES ($1, $2, $3)',
    [memberId, hashSessionToken(token), expiresAt],
  );
  return { token, expiresAt };
}

export async function registerMember({ fullName, email, password }) {
  const passwordHash = await hashPassword(password);
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await client.query(
      `INSERT INTO members (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email`,
      [fullName.trim(), normalizeEmail(email), passwordHash],
    );
    const member = result.rows[0];
    const session = await createSession(client, member.id);
    await client.query('COMMIT');
    return { member, ...session };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function loginMember({ email, password }) {
  const result = await query(
    `SELECT id, full_name, email, password_hash
     FROM members
     WHERE email = $1 AND is_active = TRUE`,
    [normalizeEmail(email)],
  );
  const member = result.rows[0];
  if (!member || !(await verifyPassword(password, member.password_hash))) return null;

  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const session = await createSession(client, member.id);
    await client.query('COMMIT');
    return {
      member: { id: member.id, full_name: member.full_name, email: member.email },
      ...session,
    };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function getMemberFromSession(token) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;

  const result = await query(
    `SELECT member.id, member.full_name, member.email
     FROM member_sessions AS session
     JOIN members AS member ON member.id = session.member_id
     WHERE session.token_hash = $1
       AND session.revoked_at IS NULL
       AND session.expires_at > NOW()
       AND member.is_active = TRUE`,
    [hashSessionToken(token)],
  );
  return result.rows[0] ?? null;
}

export async function revokeSession(token) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return;
  await query(
    'UPDATE member_sessions SET revoked_at = NOW() WHERE token_hash = $1 AND revoked_at IS NULL',
    [hashSessionToken(token)],
  );
}

export function readSessionToken(request) {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const cookie = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  return cookie ? cookie.slice(SESSION_COOKIE.length + 1) : null;
}

export function setSessionCookie(cookieStore, token, expiresAt) {
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export function clearSessionCookie(cookieStore) {
  cookieStore.delete(SESSION_COOKIE);
}

export function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
