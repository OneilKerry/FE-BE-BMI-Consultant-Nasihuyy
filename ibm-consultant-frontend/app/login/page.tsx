'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/services/api';
import styles from '../../styles/login.module.css';

export default function LoginPage() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const year = new Date().getFullYear();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    setLoading(true);
    setErrorMsg('');

    const res = await api.post('/auth/login', {
      email,
      password,
    });

    const token = res.data.access_token;

    localStorage.setItem('token', token);
    document.cookie = `token=${token}; path=/`;

    const profileRes = await api.get('/profile/me');

    const profile = profileRes.data;

    const isProfileComplete =
      profile?.fullName &&
      profile?.heightCm &&
      profile?.weightKg;

    if (!isProfileComplete) {
      router.replace('/onboarding');
      return;
    }

    router.replace('/dashboard');

  } catch (err) {
    setErrorMsg('Email atau password salah');
  } finally {
    setLoading(false);
  }
};




  return (
    <div className={styles.page}>
      <div className={styles.card}>
<section className={styles.left}>
  <img
    src="/login-illustration.png"
    alt="Login Illustration"
    className={styles.loginImage}
  />

  <div className={styles.leftText}>
    <h1 className={styles.h1}>
      Selamat datang di <br /> BMI Tracker!
    </h1>
    <p className={styles.p}>
      Masukkan akun Anda untuk melanjutkan.
    </p>
  </div>
</section>


        <section className={styles.right}>
          <div className={styles.formCard}>
            <h2 className={styles.h2}>Masuk</h2>
            <p className={styles.sub}>Silakan login ke akun Anda.</p>

            {errorMsg && (
              <div className={styles.alert}>{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <label className={styles.field}>
                <span className={styles.label}>Email</span>
                <div className={styles.inputWrap}>
                  <input
                    className={styles.input}
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    disabled={loading}
                    required
                  />
                </div>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Password</span>
                <div className={styles.inputWrap}>
                  <input
                    className={styles.input}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    disabled={loading}
                    required
                  />

                  <button
                    type="button"
                    className={styles.pwToggle}
                    onClick={() =>
                      setShowPassword((s: boolean) => !s)
                    }
                    aria-label={
                      showPassword
                        ? 'Sembunyikan password'
                        : 'Tampilkan password'
                    }
                    disabled={loading}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </label>

              <div className={styles.rowBetween}>
                <span />
                <a className={styles.link} href="/forgot-password">
                  Lupa password?
                </a>
              </div>

              <button
                className={styles.submit}
                type="submit"
                disabled={loading}
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </button>

              <div className={styles.divider}>
                <span>Belum punya akun?</span>
                <a className={styles.link} href="/register">
                  Daftar
                </a>
              </div>

              <div className={styles.footer}>
                © {year} BMI Tracker
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
