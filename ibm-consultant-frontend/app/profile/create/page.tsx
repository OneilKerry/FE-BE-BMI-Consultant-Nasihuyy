'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { api } from '@/services/api';
import styles from '../../../styles/ProfileCreaate.module.css';

export default function CreateProfilePage() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const [birthDate, setBirthDate] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const handleSubmit = async () => {
    if (!fullName || !birthDate) {
      alert('Nama dan tanggal lahir wajib diisi');
      return;
    }

    try {
      setLoading(true);

      await api.post('/profile', {
        fullName,
        gender,
        birthDate: new Date(birthDate).toISOString(),
      });

      router.push('../../bmi');
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>

        <section className={styles.left}>
          <div className={styles.leftInner}>
            <div className={styles.illusWrap}>
              <div className={styles.illusMock}>
                <Image
                  src={
                    gender === 'FEMALE'
                      ? '/avatar-female.png'
                      : '/avatar-male.png'
                  }
                  alt="Avatar"
                  width={260}
                  height={260}
                  className={styles.avatar}
                  priority
                />
              </div>
            </div>

            <h1 className={styles.h1}>Lengkapi Profil Anda</h1>
            <p className={styles.p}>
              Informasi ini digunakan untuk personalisasi aplikasi.
            </p>
          </div>
        </section>

        <section className={styles.right}>
          <div className={styles.formCard}>
            <h2 className={styles.h2}>Data Profil</h2>
            <p className={styles.sub}>Isi data di bawah ini</p>

            <div className={styles.form}>
              <label className={styles.field}>
                <span className={styles.label}>Nama Lengkap</span>
                <div className={styles.inputWrap}>
                  <input
                    className={styles.input}
                    placeholder="Masukkan nama lengkap"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </label>

              <div className={styles.genderWrap}>
                <button
                  type="button"
                  className={`${styles.genderCard} ${
                    gender === 'MALE' ? styles.active : ''
                  }`}
                  onClick={() => setGender('MALE')}
                >
                  ♂️
                  <span>Laki-laki</span>
                </button>

                <button
                  type="button"
                  className={`${styles.genderCard} ${
                    gender === 'FEMALE' ? styles.active : ''
                  }`}
                  onClick={() => setGender('FEMALE')}
                >
                  ♀️
                  <span>Perempuan</span>
                </button>
              </div>

              <label className={styles.field}>
                <span className={styles.label}>Tanggal Lahir</span>
                <div className={styles.inputWrap}>
                  <input
                    type="date"
                    className={styles.input}
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                  />
                </div>
              </label>

              <button
                className={styles.submit}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Menyimpan...' : 'Lanjutkan'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
