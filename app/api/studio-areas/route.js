import { query } from '../../../src/lib/db.js';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const result = await query(
      `SELECT display_order AS number, title, description
       FROM studio_areas
       WHERE is_active = TRUE
       ORDER BY display_order`,
    );

    const areas = result.rows.map((area) => ({
      ...area,
      number: String(area.number).padStart(2, '0'),
    }));

    return Response.json({ areas });
  } catch (error) {
    console.error('Unable to load WBGYM studio areas:', error.message);
    return Response.json({ error: 'Area studio belum dapat dimuat dari database.' }, { status: 503 });
  }
}
