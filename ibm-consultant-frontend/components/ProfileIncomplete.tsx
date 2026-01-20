'use client';

import { useRouter } from 'next/navigation';
import styles from './ProfileIncomplete.module.css';

export default function ProfileIncomplete() {
  const router = useRouter();

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.icon}>📝</div>

        <h2 className={styles.title}>
          Profil Anda Belum Lengkap
        </h2>

        <p className={styles.desc}>
          Untuk melanjutkan dan melihat dashboard BMI,
          silakan lengkapi data profil Anda terlebih dahulu.
        </p>

        <button
          className={styles.button}
          onClick={() => router.push('/profile/create')}
        >
          Lengkapi Profil
        </button>
      </div>
    </div>
  );
}
