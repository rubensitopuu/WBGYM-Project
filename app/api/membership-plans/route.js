import { query } from '../../../src/lib/db.js';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const result = await query(
      `SELECT code, name, tier, label, description, monthly_price_idr, features
       FROM membership_plans
       WHERE is_active = TRUE
       ORDER BY tier`,
    );

    const plans = result.rows.map((row) => ({
      id: row.code,
      name: row.name,
      level: String(row.tier).padStart(2, '0'),
      label: row.label,
      monthly: Number(row.monthly_price_idr),
      description: row.description,
      features: row.features.map((feature) =>
        feature.replace(/(\d{2}:\d{2})[^0-9]+(\d{2}:\d{2})/g, '$1 - $2'),
      ),
      popular: row.code === 'pro',
    }));

    return Response.json({ plans });
  } catch (error) {
    console.error('Unable to load WBGYM membership plans:', error.message);
    return Response.json({ error: 'Membership belum dapat dimuat dari database.' }, { status: 503 });
  }
}
