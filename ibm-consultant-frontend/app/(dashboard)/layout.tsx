'use client';

import { useEffect, useState } from 'react';
import styles from '@/styles/dashboard.module.css';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { api } from '@/services/api';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profile/me');
        setProfile(res.data);
      } catch {
        router.push('/login');
      }
    };

    fetchProfile();
  }, [router]);

  if (!profile) {
    return <p style={{ padding: 24 }}>Memuat dashboard...</p>;
  }

  const avatarSrc =
    profile.gender === 'FEMALE'
      ? '/avatar-female.png'
      : '/avatar-male.png';

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span>💚</span>
          <h2>BMI Tracker</h2>
        </div>

        <div className={styles.profileBox}>
          <div className={styles.avatarCircle}>
            <Image
              src={avatarSrc}
              alt="Avatar"
              width={120}
              height={120}
            />
          </div>

          <strong className={styles.name}>
            {profile.fullName}
          </strong>

          <span className={styles.height}>
            Profil Pengguna
          </span>
        </div>

        <div className={styles.bmiLegend}>
          <div className={styles.legendItem}>
            🌱 <span>Kurus</span>
            <small>&lt; 18.5</small>
          </div>
          <div className={styles.legendItem}>
            💚 <span>Ideal</span>
            <small>18.5 – 24.9</small>
          </div>
          <div className={styles.legendItem}>
            🍔 <span>Gemuk</span>
            <small>25 – 29.9</small>
          </div>
          <div className={styles.legendItem}>
            🚨 <span>Obesitas</span>
            <small>&gt; 30</small>
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <nav className={styles.topMenu}>
            <span
              className={pathname === '/dashboard' ? styles.active : ''}
              onClick={() => router.push('/dashboard')}
            >
              Beranda
            </span>

            <span
              className={pathname === '/catatan' ? styles.active : ''}
              onClick={() => router.push('/catatan')}
            >
              Catatan
            </span>

            <span
              className={pathname === '/laporan' ? styles.active : ''}
              onClick={() => router.push('/laporan')}
            >
              Laporan
            </span>

            <span
              className={pathname === '/inputbmi' ? styles.active : ''}
              onClick={() => router.push('/inputbmi')}
            >
              Masukan Bmi
            </span>

            <span
              className={pathname === '/profile' ? styles.active : ''}
              onClick={() => router.push('/profile')}
            >
              Profil
            </span>
          </nav>

          <div className={styles.topUser}>
            <span className={styles.userName}>
              {profile.fullName}
            </span>
            <div className={styles.avatarSmall}>
              <Image
                src={avatarSrc}
                alt="avatar"
                width={36}
                height={36}
              />
            </div>
          </div>
        </header>

        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
