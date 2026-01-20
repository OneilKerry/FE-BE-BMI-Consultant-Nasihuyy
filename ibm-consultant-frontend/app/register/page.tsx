'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/services/api';
import styles from '../../styles/login.module.css';

export default function RegisterPage() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const year = new Date().getFullYear();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMsg('');

      await api.post('/auth/register', {
        email,
        password,
      });

      router.push('/login');
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          'Gagal mendaftar, periksa data Anda'
      );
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
            <h2 className={styles.h2}>Daftar</h2>
            <p className={styles.sub}>
              Silakan isi data untuk membuat akun.
            </p>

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
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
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
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    disabled={loading}
                    required
                  />

                  <button
                    type="button"
                    className={styles.pwToggle}
                    onClick={() =>
                      setShowPassword((s) => !s)
                    }
                    disabled={loading}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </label>

              <button
                className={styles.submit}
                type="submit"
                disabled={loading}
              >
                {loading ? 'Mendaftarkan...' : 'Daftar'}
              </button>

              <div className={styles.divider}>
                <span>Sudah punya akun?</span>
                <a className={styles.link} href="/login">
                  Masuk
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
