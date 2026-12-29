import { query } from '../../../src/lib/db.js';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const result = await query(
      `SELECT initials, full_name AS name, specialty, bio AS note
       FROM coaches
       WHERE is_active = TRUE
       ORDER BY full_name`,
    );

    return Response.json({ coaches: result.rows });
  } catch (error) {
    console.error('Unable to load WBGYM coaches:', error.message);
    return Response.json({ error: 'Pelatih belum dapat dimuat dari database.' }, { status: 503 });
  }
}
