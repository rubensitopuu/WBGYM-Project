-- WBGYM sample data kept in sync with src/data/gymData.js.
-- Safe to run repeatedly: rows are upserted by stable slug/code/schedule keys.

-- Retire the previous demo coaches and their recurring schedules.
UPDATE class_schedules
SET is_active = FALSE, updated_at = NOW()
WHERE coach_id IN (
  SELECT id FROM coaches
  WHERE slug IN ('arman-rahardian', 'dita-prameswari', 'reza-mahendra', 'nadia-putri')
);

UPDATE coaches
SET is_active = FALSE, updated_at = NOW()
WHERE slug IN ('arman-rahardian', 'dita-prameswari', 'reza-mahendra', 'nadia-putri');

INSERT INTO coaches (slug, full_name, specialty, bio, initials) VALUES
  ('nichola-matthew', 'Nichola Matthew', 'Strength & Nutrition', 'Membangun fondasi teknikal yang baik dan mengatur nutrisi yang seimbang.', 'NM'),
  ('gabriel-mesly', 'Gabriel Mesly', 'Mobility & conditioning', 'Membantu tubuh bergerak dengan progres terukur.', 'GM'),
  ('muhammad-aqsha', 'Muhammad Aqsha', 'Powerlifting', 'Pendampingan teknik untuk angkatan yang baik.', 'MA'),
  ('fayyadh-zuhri', 'Fayyadh Zuhri', 'HIIT & recovery', 'Membantu meningkatkan energi dan pulih lebih baik.', 'FZ')
ON CONFLICT (slug) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  specialty = EXCLUDED.specialty,
  bio = EXCLUDED.bio,
  initials = EXCLUDED.initials,
  is_active = TRUE,
  updated_at = NOW();

INSERT INTO class_types (slug, name, category, description) VALUES
  ('iron-barbell', 'Iron Barbell', 'Strength', 'Latihan barbell untuk kekuatan dan teknik.'),
  ('metcon-grind', 'Metcon Grind', 'HIIT', 'Sesi intensitas tinggi dengan kombinasi gerakan.'),
  ('powerlifting-lab', 'Powerlifting Lab', 'Strength', 'Latihan squat, bench press, dan deadlift.'),
  ('mobility-reset', 'Mobility Reset', 'Recovery', 'Latihan mobilitas dan pemulihan.'),
  ('strength-basics', 'Strength Basics', 'Strength', 'Dasar latihan beban dengan teknik yang aman.'),
  ('engine-room', 'Engine Room', 'Conditioning', 'Latihan daya tahan dan kapasitas kerja.'),
  ('weekend-lift', 'Weekend Lift', 'Strength', 'Sesi angkat beban bersama di akhir pekan.'),
  ('team-conditioning', 'Team Conditioning', 'HIIT', 'Circuit conditioning dalam kelompok.')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  is_active = TRUE,
  updated_at = NOW();

INSERT INTO class_schedules (class_type_id, coach_id, weekday, start_time, duration_minutes, area, capacity)
SELECT class_type.id, coach.id, seed.weekday, seed.start_time::TIME, seed.duration_minutes, seed.area, seed.capacity
FROM (VALUES
  ('iron-barbell', 'nichola-matthew', 1, '06:30', 60, 'Main Floor', 6),
  ('metcon-grind', 'fayyadh-zuhri', 1, '09:00', 45, 'Cardio Zone', 3),
  ('powerlifting-lab', 'nichola-matthew', 1, '17:30', 60, 'Main Floor', 2),
  ('mobility-reset', 'fayyadh-zuhri', 1, '19:00', 45, 'Recovery Floor', 8),
  ('strength-basics', 'nichola-matthew', 2, '07:00', 60, 'Main Floor', 5),
  ('engine-room', 'gabriel-mesly', 2, '18:00', 45, 'Main Floor', 4),
  ('iron-barbell', 'nichola-matthew', 3, '06:30', 60, 'Main Floor', 6),
  ('metcon-grind', 'fayyadh-zuhri', 3, '17:30', 45, 'Cardio Zone', 3),
  ('powerlifting-lab', 'nichola-matthew', 4, '07:00', 60, 'Main Floor', 4),
  ('mobility-reset', 'fayyadh-zuhri', 4, '18:30', 45, 'Recovery Floor', 7),
  ('strength-basics', 'nichola-matthew', 5, '06:30', 60, 'Main Floor', 6),
  ('engine-room', 'gabriel-mesly', 5, '17:30', 45, 'Main Floor', 5),
  ('weekend-lift', 'nichola-matthew', 6, '08:00', 60, 'Main Floor', 8),
  ('team-conditioning', 'fayyadh-zuhri', 6, '10:00', 45, 'Cardio Zone', 10)
) AS seed(class_slug, coach_slug, weekday, start_time, duration_minutes, area, capacity)
JOIN class_types AS class_type ON class_type.slug = seed.class_slug
JOIN coaches AS coach ON coach.slug = seed.coach_slug
ON CONFLICT (class_type_id, coach_id, weekday, start_time, area) DO UPDATE SET
  duration_minutes = EXCLUDED.duration_minutes,
  capacity = EXCLUDED.capacity,
  is_active = TRUE,
  updated_at = NOW();

INSERT INTO membership_plans (code, name, tier, label, description, monthly_price_idr, features) VALUES
  ('basic', 'Basic', 1, 'Akses gym', 'Latihan mandiri dengan akses penuh ke area gym.', 250000,
    '["Akses gym setiap hari, 06:00 - 22:00", "Program latihan pemula", "1 sesi orientasi bersama pelatih"]'::JSONB),
  ('pro', 'Pro', 2, 'Paling populer', 'Pilihan untuk progres konsisten dengan akses kelas grup dan tracking.', 325000,
    '["Semua fasilitas paket Basic", "Akses tanpa batas ke kelas grup", "Evaluasi progres setiap bulan"]'::JSONB),
  ('vip', 'VIP', 3, 'All-access', 'Pendampingan intensif dengan personal coaching di setiap sesi.', 475000,
    '["Semua fasilitas paket Pro", "4 sesi personal training per bulan", "Konsultasi nutrisi bulanan"]'::JSONB)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  tier = EXCLUDED.tier,
  label = EXCLUDED.label,
  description = EXCLUDED.description,
  monthly_price_idr = EXCLUDED.monthly_price_idr,
  features = EXCLUDED.features,
  is_active = TRUE,
  updated_at = NOW();

INSERT INTO studio_areas (slug, display_order, title, description) VALUES
  ('recovery-floor', 1, 'Recovery floor', 'Swimming pool, shower,and ice bath'),
  ('main-floor', 2, 'Main floor', 'Area utama untuk latihan strength dan conditioning.'),
  ('cardio-zone', 3, 'Cardio zone', 'Area untuk latihan kardiovaskular.')
ON CONFLICT (slug) DO UPDATE SET
  display_order = EXCLUDED.display_order,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  is_active = TRUE,
  updated_at = NOW();
