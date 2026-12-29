export const weekdays = [
  { id: 'senin', label: 'Senin' },
  { id: 'selasa', label: 'Selasa' },
  { id: 'rabu', label: 'Rabu' },
  { id: 'kamis', label: 'Kamis' },
  { id: 'jumat', label: 'Jumat' },
  { id: 'sabtu', label: 'Sabtu' },
  { id: 'minggu', label: 'Minggu' },
];

//hari,jam,jenis latihan,kategori,pelatih,area kelas,sisa slot, dan durasi sesi
export const classSessions = [
  { id: 'c1', day: 'senin', time: '06:30', name: 'Iron Barbell', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 6, duration: 60 },
  { id: 'c2', day: 'senin', time: '09:00', name: 'Metcon Grind', category: 'HIIT', coach: 'Fayyadh', area: 'Cardio Zone', slots: 3, duration: 45 },
  { id: 'c3', day: 'senin', time: '17:30', name: 'Powerlifting Lab', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 2, duration: 60 },
  { id: 'c4', day: 'senin', time: '19:00', name: 'Mobility Reset', category: 'Recovery', coach: 'Fayyadh', area: 'Recovery Floor', slots: 8, duration: 45 },
  { id: 'c5', day: 'selasa', time: '07:00', name: 'Strength Basics', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 5, duration: 60 },
  { id: 'c6', day: 'selasa', time: '18:00', name: 'Engine Room', category: 'Conditioning', coach: 'Gabriel', area: 'Main Floor', slots: 4, duration: 45 },
  { id: 'c7', day: 'rabu', time: '06:30', name: 'Iron Barbell', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 6, duration: 60 },
  { id: 'c8', day: 'rabu', time: '17:30', name: 'Metcon Grind', category: 'HIIT', coach: 'Fayyadh', area: 'Cardio Zone', slots: 3, duration: 45 },
  { id: 'c9', day: 'kamis', time: '07:00', name: 'Powerlifting Lab', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 4, duration: 60 },
  { id: 'c10', day: 'kamis', time: '18:30', name: 'Mobility Reset', category: 'Recovery', coach: 'Fayyadh', area: 'Recovery Floor', slots: 7, duration: 45 },
  { id: 'c11', day: 'jumat', time: '06:30', name: 'Strength Basics', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 6, duration: 60 },
  { id: 'c12', day: 'jumat', time: '17:30', name: 'Engine Room', category: 'Conditioning', coach: 'Gabriel', area: 'Main Floor', slots: 5, duration: 45 },
  { id: 'c13', day: 'sabtu', time: '08:00', name: 'Weekend Lift', category: 'Strength', coach: 'Nichola', area: 'Main Floor', slots: 8, duration: 60 },
  { id: 'c14', day: 'sabtu', time: '10:00', name: 'Team Conditioning', category: 'HIIT', coach: 'Fayyadh', area: 'Cardio Zone', slots: 10, duration: 45 },
];

//membership plan section
export const membershipPlans = [
  {
    id: 'basic', name: 'Basic', level: '01', label: 'Akses gym', monthly: 250000,
    description: 'Latihan mandiri dengan akses penuh ke area gym.',
    features: ['Akses gym setiap hari, 06:00 - 22:00', 'Program latihan pemula', '1 sesi orientasi bersama pelatih'],
  },
  {
    id: 'pro', name: 'Pro', level: '02', label: 'Paling populer', monthly: 325000,
    description: 'Pilihan untuk progres konsisten dengan akses kelas grup dan tracking.',
    features: ['Semua fasilitas paket Basic', 'Akses tanpa batas ke kelas grup', 'Evaluasi progres setiap bulan'],
    popular: true,
  },
  {
    id: 'vip', name: 'VIP', level: '03', label: 'All-access', monthly: 475000,
    description: 'Pendampingan intensif dengan personal coaching di setiap sesi.',
    features: ['Semua fasilitas paket Pro', '4 sesi personal training per bulan', 'Konsultasi nutrisi bulanan'],
  },
];

//nama pelatih section
export const coaches = [
  { initials: 'NM', name: 'Nichola Matthew', specialty: 'Strength & Nutrition', note: 'Membangun fondasi teknikal yang baik dan mengatur nutrisi yang seimbang.' },
  { initials: 'GM', name: 'Gabriel Mesly', specialty: 'Mobility & conditioning', note: 'Membantu tubuh bergerak dengan progres terukur.' },
  { initials: 'MA', name: 'Muhammad Aqsha', specialty: 'Powerlifting', note: 'Pendampingan teknik untuk angkatan yang baik.' },
  { initials: 'FZ', name: 'Fayyadh Zuhri', specialty: 'HIIT & recovery', note: 'Membantu meningkatkan energi dan pulih lebih baik.' },
];

//area kelas
export const studioAreas = [
  { number: '01', title: 'Recovery floor', description: 'Swimming pool, shower,and ice bath' },
  { number: '02', title: 'Main floor', description: 'Area utama untuk latihan strength dan conditioning.' },
  { number: '03', title: 'Cardio zone', description: 'Area untuk latihan kardiovaskular.' },
];

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID').format(amount);
}
