'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AuthForm({ mode }) {
  const router = useRouter();
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setFieldErrors((current) => ({ ...current, [event.target.name]: '' }));
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    setFieldErrors({});

    try {
      const response = await fetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok) {
        setMessage(payload.error || 'Permintaan belum dapat diproses.');
        setFieldErrors(payload.errors || {});
        return;
      }

      router.replace('/akun');
      router.refresh();
    } catch {
      setMessage('Server belum dapat dihubungi. Coba lagi sebentar.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page page-gutter">
      <div className="auth-orbit" aria-hidden="true" />
      <Link className="wordmark auth-wordmark" href="/">WB<span>GYM</span></Link>
      <section className="auth-card" aria-labelledby="auth-title">
        <p className="eyebrow"><span className="status-dot" /> WBGYM</p>
        <h1 id="auth-title">{isRegister ? <>MULAI<br /><span>PERJALANAN.</span></> : <>Selamat<br /><span>Datang</span></>}</h1>
        <p className="auth-intro">{isRegister ? 'Buat akun untuk menjadi bagian dari WBGYM.' : 'Masuk untuk menemukan jiwa latihanmu.'}</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <label>
              Nama lengkap
              <input autoComplete="name" name="fullName" onChange={updateField} required value={form.fullName} />
              {fieldErrors.fullName && <span className="field-error">{fieldErrors.fullName}</span>}
            </label>
          )}
          <label>
            Email
            <input autoComplete="email" name="email" onChange={updateField} required type="email" value={form.email} />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </label>
          <label>
            Password
            <input autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : undefined} name="password" onChange={updateField} required type="password" value={form.password} />
            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            {isRegister && <span className="input-hint">Gunakan minimal 8 karakter.</span>}
          </label>

          {message && <p className="form-message" role="alert">{message}</p>}
          <button className="button button-primary auth-submit" disabled={submitting} type="submit">
            {submitting ? 'Memproses…' : isRegister ? 'Buat akun' : 'Masuk'} <span aria-hidden="true">↗</span>
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
          <Link href={isRegister ? '/login' : '/register'}>{isRegister ? 'Masuk' : 'Daftar member'}</Link>
        </p>
      </section>
    </main>
  );
}
