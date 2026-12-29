import { query } from '../../../src/lib/db.js';

export const runtime = 'nodejs';

const weekdays = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const requestedDay = searchParams.get('day');

  if (requestedDay && !weekdays.includes(requestedDay)) {
    return Response.json({ error: 'Hari tidak valid.' }, { status: 400 });
  }

  const values = requestedDay ? [weekdays.indexOf(requestedDay) + 1] : [];
  const dayFilter = requestedDay ? 'AND schedule.weekday = $1' : '';

  try {
    const result = await query(
      `SELECT
         schedule.id,
         schedule.weekday,
         TO_CHAR(schedule.start_time, 'HH24:MI') AS time,
         schedule.duration_minutes AS duration,
         schedule.area,
         schedule.capacity AS slots,
         class_type.name,
         class_type.category,
         SPLIT_PART(coach.full_name, ' ', 1) AS coach
       FROM class_schedules AS schedule
       JOIN class_types AS class_type ON class_type.id = schedule.class_type_id
       JOIN coaches AS coach ON coach.id = schedule.coach_id
       WHERE schedule.is_active = TRUE
         AND class_type.is_active = TRUE
         AND coach.is_active = TRUE
         ${dayFilter}
       ORDER BY schedule.weekday, schedule.start_time`,
      values,
    );

    const classes = result.rows.map((row) => ({
      id: row.id,
      day: weekdays[row.weekday - 1],
      time: row.time,
      duration: row.duration,
      area: row.area,
      slots: row.slots,
      name: row.name,
      category: row.category,
      coach: row.coach,
    }));

    return Response.json({ classes });
  } catch (error) {
    console.error('Unable to load WBGYM classes:', error.message);
    return Response.json({ error: 'Jadwal belum dapat dimuat dari database.' }, { status: 503 });
  }
}
