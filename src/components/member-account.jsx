'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MemberAccount() {
  const router = useRouter();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401) {
          router.replace('/login');
          return null;
        }
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || 'Profil belum dapat dimuat.');
        return payload.member;
      })
      .then((profile) => {
        if (active && profile) setMember(profile);
      })
      .catch((error) => {
        if (active) setMessage(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [router]);

  async function logout() {
    setMessage('');
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Logout belum dapat diproses.');
      router.replace('/');
      router.refresh();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="account-page page-gutter">
      <Link className="wordmark auth-wordmark" href="/">WB<span>GYM</span></Link>
      <section className="account-card">
        <p className="eyebrow"><span className="status-dot" /> MEMBER AREA</p>
        {loading ? <h1>MEMUAT PROFIL…</h1> : member ? (
          <>
            <h1>HALO,<br /><span>{member.full_name}</span></h1>
            <p className="account-email">{member.email}</p>
            <div className="account-next-step">
              <span className="eyebrow">LANGKAH BERIKUTNYA</span>
              <p>Profil anggota sudah aktif. Reservasi kelas dan informasi membership akan tersedia di dashboard ini pada tahap berikutnya.</p>
              <Link className="button button-primary" href="/#kelas">Jelajahi kelas <span aria-hidden="true">↗</span></Link>
            </div>
            <button className="account-logout" onClick={logout} type="button">Keluar dari akun</button>
          </>
        ) : <p className="form-message" role="alert">{message || 'Mengalihkan ke halaman masuk…'}</p>}
        {message && member && <p className="form-message" role="alert">{message}</p>}
      </section>
    </main>
  );
}
