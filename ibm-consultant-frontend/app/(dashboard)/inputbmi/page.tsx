'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import styles from './inputBmi.module.css';
import { useRouter } from 'next/navigation';


export default function BmiPage() {
    const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [weightKg, setWeightKg] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const genderImage =
  profile?.gender === 'FEMALE'
    ? '/bmi-female.png'
    : profile?.gender === 'MALE'
    ? '/bmi-male.png'
    : '/bmi-female.png';



  useEffect(() => {
  setMounted(true);

  api.get('/profile/me')
    .then((res) => setProfile(res.data))
    .catch(() => setProfile(null));
}, []);

  if (!mounted) return null;

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMsg('');

      const res = await api.post('/bmi', {
        weightKg: Number(weightKg),
        heightCm: Number(heightCm),
      });

      router.push('/dashboard');
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          'Gagal menghitung BMI'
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
    src={genderImage}
    alt="BMI Illustration"
    className={styles.genderImage}
  />

  <div className={styles.leftText}>
    <h1 className={styles.h1}>
      Hitung <br /> BMI Anda
    </h1>
    <p className={styles.p}>
      Masukkan berat dan tinggi badan Anda
    </p>
  </div>
</section>
        <section className={styles.right}>
          <div className={styles.formCard}>
            <h2 className={styles.h2}>BMI Calculator</h2>
            <p className={styles.sub}>
              Data disimpan ke riwayat BMI Anda
            </p>

            {errorMsg && (
              <div className={styles.alert}>{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <label className={styles.field}>
                <span className={styles.label}>
                  Berat Badan (kg)
                </span>
                <div className={styles.inputWrap}>
                  <input
                    className={styles.input}
                    type="number"
                    placeholder="contoh: 65"
                    value={weightKg}
                    onChange={(e) =>
                      setWeightKg(e.target.value)
                    }
                    required
                    min="1"
                    step="0.1"
                  />
                </div>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>
                  Tinggi Badan (cm)
                </span>
                <div className={styles.inputWrap}>
                  <input
                    className={styles.input}
                    type="number"
                    placeholder="contoh: 170"
                    value={heightCm}
                    onChange={(e) =>
                      setHeightCm(e.target.value)
                    }
                    required
                    min="50"
                    max="250"
                  />
                </div>
              </label>

              <button
                className={styles.submit}
                type="submit"
                disabled={loading}
              >
                {loading ? 'Menghitung...' : 'Hitung BMI'}
              </button>
            </form>

            {result && (
              <div style={{ marginTop: 20 }}>
                <h3>Hasil BMI</h3>
                <p>
                  <b>BMI:</b> {result.bmiValue}
                </p>
                <p>
                  <b>Kategori:</b>{' '}
                  {result.category?.label}
                </p>
                {result.recommendation && (
                  <p>
                    <b>Saran:</b>{' '}
                    {result.recommendation.title}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
