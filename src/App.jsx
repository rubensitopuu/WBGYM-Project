'use client';

import { useState } from 'react';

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
        <a className="nav-cta" href="#membership" onClick={() => setMenuOpen(false)}>Gabung <ArrowIcon /></a>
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
        <div className="hero-coordinate">06°12' S<br />106°49' E</div>
      </div>
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> Ruang latihan untuk semua level</p>
        <h1 id="hero-title">BUILD YOUR<br /><span>STRONGEST</span><br />SELF.</h1>
        <div className="hero-bottom">
          <p>Latih tubuh. Bangun disiplin.<br />Temukan kekuatanmu di WBGYM.</p>
          <a className="button button-primary" href="#membership">Jelajahi WBGYM <ArrowIcon /></a>
        </div>
      </div>
      <p className="hero-index">01 — 05 <span>SCROLL TO EXPLORE ↓</span></p>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="intro-strip page-gutter" aria-label="Keunggulan WBGYM">
      <p>BUILT FOR <span>PROGRESS</span></p>
      <p>LATIHAN TERARAH <b>✳</b> PELATIH BERPENGALAMAN <b>✳</b> KOMUNITAS KUAT</p>
    </section>
  );
}

function SectionIntro({ number, title, description, id }) {
  return (
    <div className="section-intro" id={id}>
      <p className="eyebrow">{number} / WBGYM</p>
      <div>
        <h2>{title}</h2>
        <p className="section-description">{description}</p>
      </div>
    </div>
  );
}

function PreviewSections() {
  return (
    <main>
      <section className="preview-section page-gutter" id="kelas">
        <SectionIntro number="01" title={<>TRAIN WITH<br />INTENTION.</>} description="Kelas dan program latihan yang dirancang untuk membantumu terus berkembang." />
        <div className="preview-line"><span>Jadwal kelas mingguan</span><a href="#kontak">Lihat jadwal <ArrowIcon /></a></div>
      </section>
      <section className="preview-section membership-preview page-gutter" id="membership">
        <SectionIntro number="02" title={<>FIND YOUR<br />RHYTHM.</>} description="Pilih akses latihan yang sesuai dengan tujuan dan ritme hidupmu." />
        <div className="preview-line"><span>Paket membership WBGYM</span><a href="#kontak">Bandingkan paket <ArrowIcon /></a></div>
      </section>
      <section className="preview-section page-gutter" id="pelatih">
        <SectionIntro number="03" title={<>STRONGER,<br />TOGETHER.</>} description="Pelatih yang siap mendukung prosesmu, dari langkah pertama hingga target berikutnya." />
        <div className="preview-line"><span>Kenali tim pelatih kami</span><a href="#kontak">Temui pelatih <ArrowIcon /></a></div>
      </section>
      <section className="studio-band page-gutter" id="studio">
        <p className="eyebrow">04 / STUDIO</p>
        <h2>YOUR SPACE<br />TO GET STRONG.</h2>
        <p>Area latihan yang dibuat untuk fokus, bergerak, dan bertumbuh.</p>
      </section>
      <footer className="site-footer page-gutter" id="kontak">
        <a className="wordmark" href="#beranda">WB<span>GYM</span></a>
        <p>Siap mulai perjalananmu?<br /><a href="mailto:hello@wbgym.id">Hubungi tim WBGYM <ArrowIcon /></a></p>
        <span className="footer-note">© 2026 WBGYM · BUILD YOUR STRONGEST SELF</span>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <IntroStrip />
      <PreviewSections />
    </>
  );
}
