'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import styles from '@/styles/dashboard.module.css';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>({});
  const [latest, setLatest] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    api.get('/profile/me')
      .then((res) => setProfile(res.data))
      .catch(() => setProfile({}));

    api.get('/bmi/latest')
      .then((res) => setLatest(res.data))
      .catch(() => setLatest(null));

    api.get('/bmi/history')
      .then((res) => setHistory(res.data))
      .catch(() => setHistory([]));
  }, []);

  const chartData = [...history]
    .sort(
      (a, b) =>
        new Date(a.recordedAt).getTime() -
        new Date(b.recordedAt).getTime()
    )
    .slice(-5);

  return (
  <div>
    <h1>Hai, {profile?.fullName || 'Pengguna'}</h1>
    <p>Pantau dan catat BMI Anda secara rutin.</p>

    <div className={styles.cards}>
      <div className={styles.card}>
        <h3>BMI Terakhir</h3>

        {latest ? (
          <div className={styles.bmiRow}>
            <div>
              <div className={styles.bmiValue}>
                {latest.bmiValue}
              </div>
              <span className={styles.badge}>
                {latest.category.label}
              </span>
            </div>

            {chartData.length > 1 && (
              <div className={styles.miniChart}>
                <ResponsiveContainer width="100%" height={120}>
                  <LineChart data={chartData}>
                    <XAxis
                      dataKey="recordedAt"
                      tickFormatter={(v) =>
                        new Date(v).toLocaleDateString()
                      }
                    />
                    <YAxis domain={['auto', 'auto']} />
                    <Tooltip
                      formatter={(value) => [
                        `${value}`,
                        'BMI',
                      ]}
                    />
                    <Line
                      type="monotone"
                      dataKey="bmiValue"
                      stroke="#4d745c"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        ) : (
          <p>Belum ada data BMI</p>
        )}
      </div>

      <div className={styles.card}>
        <h3>Rekomendasi</h3>
        {latest ? (
          <p>{latest.recommendation?.content}</p>
        ) : (
          <p>
            Silakan input BMI untuk mendapatkan
            rekomendasi.
          </p>
        )}
      </div>
    </div>

    <section className={styles.history}>
      <h3>Riwayat BMI Terbaru</h3>

      {history.length === 0 ? (
        <p>Belum ada riwayat BMI</p>
      ) : (
        history.slice(0, 5).map((item) => (
          <div key={item.id} className={styles.historyItem}>
            <span>
              {new Date(item.recordedAt).toLocaleDateString()}
            </span>
            <span>{item.weightKg} kg</span>
            <span>{item.bmiValue}</span>
          </div>
        ))
      )}
    </section>
  
  </div>
);
}
