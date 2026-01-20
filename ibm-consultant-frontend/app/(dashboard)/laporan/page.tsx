'use client';

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { api } from '@/services/api';
import styles from './laporan.module.css';

type BmiRecord = {
  id: number;
  bmiValue: number;
  recordedAt: string;
};

export default function LaporanPage() {
  const [data, setData] = useState<BmiRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get('/bmi/history');

      const sorted = res.data
        .map((item: any) => ({
          id: item.id,
          bmiValue: item.bmiValue,
          recordedAt: new Date(item.recordedAt).toLocaleDateString(
            'id-ID'
          ),
        }))
        .reverse();

      setData(sorted);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className={styles.loading}>Memuat laporan...</p>;
  }

  if (data.length === 0) {
    return (
      <p className={styles.empty}>
        Belum ada data BMI untuk ditampilkan.
      </p>
    );
  }

  const bmiValues = data.map((d) => d.bmiValue);

  const summary = {
    latest: bmiValues[bmiValues.length - 1],
    min: Math.min(...bmiValues),
    max: Math.max(...bmiValues),
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Laporan BMI</h1>
      <p className={styles.subtitle}>
        Perkembangan BMI Anda dari waktu ke waktu
      </p>

      <div className={styles.summary}>
        <div className={styles.summaryCard}>
          <span>BMI Terakhir</span>
          <strong>{summary.latest}</strong>
        </div>

        <div className={styles.summaryCard}>
          <span>BMI Terendah</span>
          <strong>{summary.min}</strong>
        </div>

        <div className={styles.summaryCard}>
          <span>BMI Tertinggi</span>
          <strong>{summary.max}</strong>
        </div>
      </div>

      <div className={styles.chartCard}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="recordedAt" />
            <YAxis domain={['auto', 'auto']} />
            <Tooltip />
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
    </div>
  );
}
