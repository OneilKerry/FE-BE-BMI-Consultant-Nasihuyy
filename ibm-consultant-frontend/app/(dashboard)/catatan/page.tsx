'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import styles from './catatan.module.css';

type BmiRecord = {
  id: number;
  weightKg: number;
  heightCm: number;
  bmiValue: number;
  recordedAt: string;
  category: {
    label: string;
  };
};

export default function CatatanPage() {
  const [records, setRecords] = useState<BmiRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await api.get('/bmi/history');
      setRecords(res.data);
      setLoading(false);
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <p className={styles.loading}>Memuat catatan BMI...</p>;
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Catatan BMI</h1>
      <p className={styles.subtitle}>
        Riwayat pencatatan BMI Anda
      </p>

      <div className={styles.list}>
        {records.map((item) => (
          <div key={item.id} className={styles.card}>
            <div>
              <strong>{item.bmiValue}</strong>
              <span className={styles.badge}>
                {item.category.label}
              </span>
            </div>

            <div className={styles.meta}>
              <span>⚖️ {item.weightKg} kg</span>
              <span>📏 {item.heightCm} cm</span>
              <span>
                📅{' '}
                {new Date(item.recordedAt).toLocaleDateString(
                  'id-ID'
                )}
              </span>
            </div>
          </div>
        ))}

        {records.length === 0 && (
          <p className={styles.empty}>
            Belum ada catatan BMI.
          </p>
        )}
      </div>
    </div>
  );
}
