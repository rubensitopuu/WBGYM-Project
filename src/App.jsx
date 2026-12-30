'use client';

import { useEffect, useState } from 'react';
import { classSessions, coaches, formatRupiah, membershipPlans, studioAreas, weekdays } from './data/gymData.js';

const navigation = [
  ['Kelas', '#kelas'],
  ['Membership', '#membership'],
  ['Pelatih', '#pelatih'],
  ['Studio', '#studio'],
  ['Kontak', '#kontak'],
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [member, setMember] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (active) setMember(payload?.member ?? null);
      })
      .catch(() => {
        if (active) setMember(null);
      });

    return () => { active = false; };
  }, []);

  return (
    <header className="site-header">
      <a className="wordmark" href="#beranda" aria-label="WBGYM, ke beranda">WB<span>GYM</span></a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
        <span className="menu-lines" aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigasi utama">
        {navigation.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href={member ? '/akun' : '/login'} onClick={() => setMenuOpen(false)}>
          {member ? 'Akun anggota' : 'Masuk'} <ArrowIcon />
        </a>
        <a className="nav-join" href="#membership" onClick={() => setMenuOpen(false)}>Gabung <ArrowIcon /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero page-gutter" id="beranda" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-cross">WB<span>GYM</span></div>
      </div>
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> Menyediakan Ruang latihan terbaik untukmu </p>
        <h1 id="hero-title">BUILD YOUR<br /><span>STRONGEST</span><br />SELF.</h1>
        <div className="hero-bottom">
          <p>Bentuk otot dan<br />Temukan dirimu di WBGYM.</p>
          <a className="button button-primary" href="#membership">Lihat membership <ArrowIcon /></a>
        </div>
      </div>
      <p className="hero-index"> <span>SCROLL TO EXPLORE ↓</span></p>
    </section>
  );
}

//kelas section
function IntroStrip() {
  return (
    <section className="intro-strip page-gutter" aria-label="Keunggulan WBGYM">
      <p>BUILD THE <span> MUSCLES </span></p>
      <p>LATIHAN TERARAH <b>|</b> PELATIH BERPENGALAMAN <b>|</b> KOMUNITAS </p>
    </section>
  );
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{number} / {eyebrow}</p>
      <div>
        <h2>{title}</h2>
        <p className="section-description">{description}</p>
      </div>
    </div>
  );
}

function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState('senin');
  const [sessionsData, setSessionsData] = useState(classSessions);
  const [dataSource, setDataSource] = useState('sample');
  const sessions = sessionsData.filter((session) => session.day === selectedDay);
  const selectedLabel = weekdays.find((day) => day.id === selectedDay)?.label;

  useEffect(() => {
    let active = true;
    fetch('/api/classes', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Class API unavailable');
        return response.json();
      })
      .then((payload) => {
        if (!active || !Array.isArray(payload.classes)) return;
        setSessionsData(payload.classes);
        setDataSource('database');
      })
      .catch(() => {
        if (active) setDataSource('sample');
      });

    return () => { active = false; };
  }, []);

  return (
    <section className="content-section page-gutter" id="kelas">
      <SectionHeading
        eyebrow="Kelas"
        title={<>TRAIN WITH<br />INTENTION.</>}
        description="Pilih hari latihanmu dan temukan sesi kekuatan, conditioning, serta recovery bersama pelatih terbaik WBGYM."
      />
      <div className="schedule-toolbar">
        <div className="day-tabs" role="group" aria-label="Pilih hari kelas">
          {weekdays.map((day) => (
            <button
              aria-pressed={selectedDay === day.id}
              className={`day-tab${selectedDay === day.id ? ' is-active' : ''}`}
              id={`tab-${day.id}`}
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              type="button"
            >
              {day.label}
            </button>
          ))}
        </div>
        <p className="schedule-count"><span className="status-dot" /> {sessions.length} kelas · {selectedLabel}</p>
      </div>
      <div className="schedule-labels" aria-hidden="true">
        <span>Waktu</span><span>Kelas & kategori</span><span>Coach</span><span>Area & slot</span><span>Kelas</span>
      </div>
      <div className="schedule-list" aria-live="polite">
        {sessions.length ? sessions.map((session) => (
          <article className="class-row" key={session.id}>
            <div className="class-time"><strong>{session.time}</strong><span>{session.duration} min</span></div>
            <div className="class-name"><h3>{session.name}</h3><span className="category-chip">{session.category}</span></div>
            <p className="class-coach">Coach {session.coach}</p>
            <div className="class-area"><span>{session.area}</span><span className={session.slots <= 3 ? 'slot-count is-low' : 'slot-count'}><i />{session.slots} slot tersisa</span></div>
            <a className="button button-small" href="#kontak" aria-label={`Tanyakan kelas ${session.name} pukul ${session.time}`}>Lihat kelas <ArrowIcon /></a>
          </article>
        )) : (
          <p className="empty-schedule">Belum ada kelas terjadwal untuk {selectedLabel}. Coba pilih hari lainnya.</p>
        )}
      </div>
      <p className="demo-note">{dataSource === 'database' ? 'Jadwal dimuat dari database WBGYM.' : 'Menampilkan data contoh. Hubungkan PostgreSQL untuk memuat jadwal dari database.'}</p>
    </section>
  );
}

//membership section
function MembershipSection() {
  const [billing, setBilling] = useState('monthly');
  const [plans, setPlans] = useState(membershipPlans);

  useEffect(() => {
    let active = true;
    fetch('/api/membership-plans', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Membership API unavailable');
        return response.json();
      })
      .then((payload) => {
        if (active && Array.isArray(payload.plans) && payload.plans.length) setPlans(payload.plans);
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  return (
    <section className="membership-section page-gutter" id="membership">
      <SectionHeading
        eyebrow="Membership"
        title={<>FIND YOUR<br />SOUL.</>}
        description="Tiga tingkat akses untuk mendukung disiplin latihanmu, dari sesi mandiri hingga pendampingan personal."
      />
      <div className="membership-toolbar">
        <p className="eyebrow">Pilih periode pembayaran</p>
        <div className="billing-toggle" role="group" aria-label="Periode pembayaran">
          <button className={billing === 'monthly' ? 'is-active' : ''} onClick={() => setBilling('monthly')} type="button" aria-pressed={billing === 'monthly'}>Bulanan</button>
          <button className={billing === 'yearly' ? 'is-active' : ''} onClick={() => setBilling('yearly')} type="button" aria-pressed={billing === 'yearly'}>Tahunan <span>−20%</span></button>
        </div>
      </div>
      <div className="plan-grid">
        {plans.map((plan) => {
          const price = billing === 'yearly' ? Math.round(plan.monthly * 0.8) : plan.monthly;
          const yearlyTotal = price * 12;
          return (
            <article className={`plan-card${plan.popular ? ' is-popular' : ''}`} key={plan.id}>
              <div className="plan-topline"><span>Tier {plan.level}</span><span className="plan-label">{plan.label}</span></div>
              <h3>{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-price">
                <p><span>Rp</span> {formatRupiah(price)} <small>/ bulan</small></p>
                <span>{billing === 'yearly' ? `Ditagih Rp ${formatRupiah(yearlyTotal)} per tahun` : 'dapat berhenti kapan saja'}</span>
              </div>
              <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
              <a className={`button plan-button${plan.popular ? ' button-primary' : ''}`} href="#kontak">Pilih {plan.name} <ArrowIcon /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

//coaches section
function CoachesSection() {
  const [coachData, setCoachData] = useState(coaches);

  useEffect(() => {
    let active = true;
    fetch('/api/coaches', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Coach API unavailable');
        return response.json();
      })
      .then((payload) => {
        if (active && Array.isArray(payload.coaches) && payload.coaches.length) setCoachData(payload.coaches);
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  return (
    <section className="content-section page-gutter" id="pelatih">
      <SectionHeading
        eyebrow="Pelatih"
        title={<>BE<br />STRONGER.</>}
        description="Kami punya coach sertifikasi yang siap membantumu berlatih dengan teknik yang baik dan progres yang terarah."
      />
      <div className="coach-grid">
        {coachData.map((coach, index) => (
          <article className="coach-card" key={coach.initials}>
            <div className={`coach-mark coach-mark-${index + 1}`} aria-hidden="true"><span>{coach.initials}</span><i /></div>
            <p className="eyebrow">{coach.specialty}</p>
            <h3>{coach.name}</h3>
            <p>{coach.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function StudioSection() {
  const [areas, setAreas] = useState(studioAreas);

  useEffect(() => {
    let active = true;
    fetch('/api/studio-areas', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Studio API unavailable');
        return response.json();
      })
      .then((payload) => {
        if (active && Array.isArray(payload.areas) && payload.areas.length) setAreas(payload.areas);
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  return (
    <section className="studio-section page-gutter" id="studio">
      <div className="studio-heading">
        <p className="eyebrow">/ Studio WBGYM</p>
        <h2>YOUR SPACE<br />TO GET THE MUSCLES.</h2>
        <p>Ruang latihan yang dibuat untuk fokus, bergerak, dan bertumbuh.</p>
      </div>
      <div className="studio-grid">
        {areas.map((area) => (
          <article className="studio-card" key={area.number}>
            <span className="studio-number">{area.number}</span>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <span className="studio-card-mark" aria-hidden="true"></span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section page-gutter" id="kontak">
      <p className="eyebrow">/ Mulai perjalananmu</p>
      <div className="contact-layout">
        <h2>READY TO<br /><span>SHOW UP?</span></h2>
        <div className="contact-copy">
          <p> Hubungi tim WBGYM untuk mendapatkan informasi dan mengatur kunjungan lebih lanjut.</p>
          <a className="button button-primary" href="mailto:wbgymindonesia@gmail.com?subject=Informasi%20WBGYM">Hubungi WBGYM <ArrowIcon /></a>
        </div>
      </div>
      <div className="contact-details">
        <div><span>Email</span><a href="mailto:wbgymindonesia@gmail.com">wbgymindonesia@gmail.com</a></div>
        <div><span>Jam operasional</span><p>Setiap hari · 06:00–22:00</p></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer page-gutter">
      <a className="wordmark" href="#beranda">WB<span>GYM</span></a>
      <p>Build your strongest self.</p>
      <span className="footer-note">© 2026 WBGYM · SEMUA HAK DILINDUNGI</span>
      <a className="back-to-top" href="#beranda">Kembali ke atas ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <IntroStrip />
      <main>
        <ScheduleSection />
        <MembershipSection />
        <CoachesSection />
        <StudioSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
