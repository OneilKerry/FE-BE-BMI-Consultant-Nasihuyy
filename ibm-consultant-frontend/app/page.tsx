import {
  Calculator,
  Activity,
  TrendingUp,
  Lock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import styles from "./landing.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.mainContainer}>
      <nav className={styles.container}>
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <Activity size={28} fill="currentColor" />
            </div>
            <span>BMI Tracker</span>
          </div>

          <div className={styles.navButtons}>
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Masuk
            </button>
            <button className={`${styles.btn} ${styles.btnSecondary}`}>
              Daftar
            </button>
          </div>
        </div>
      </nav>

      <section className={styles.container}>
        <div className={styles.heroSection}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Pantau Kesehatanmu <br />
              <span className={styles.highlight}>dengan Mudah</span>
            </h1>
            <p className={styles.heroDesc}>
              BMI Tracker membantu Anda menghitung, memantau, dan memahami
              indeks massa tubuh secara praktis untuk hidup yang lebih sehat.
            </p>
            <div className={styles.heroButtons}>
              <button className={`${styles.btn} ${styles.btnPrimary}`}>
                Daftar Sekarang
              </button>
              <button className={`${styles.btn} ${styles.btnSecondary}`}>
                Masuk
              </button>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <div className={styles.illustrationPlaceholder}>
              <img
                src="/landingPage.png"
                alt="landing Illustration"
                className={styles.landingImage}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.aboutSection}`}>
        <div className={styles.aboutContainer}>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionTitle}>Apa itu BMI Tracker?</h2>
            <p className={styles.heroDesc}>
              BMI Tracker adalah aplikasi berbasis web yang digunakan untuk
              menghitung Body Mass Index (BMI) dan memberikan kategori berat
              badan berdasarkan standar kesehatan.
            </p>

            <Link href="#" className={styles.linkWithIcon}>
              Pelajari lebih lanjut <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.phoneWrapper}>
            <div className={styles.phoneMockup}>
              <div className={styles.notch}></div>

              <div className={styles.mockupScreen}>
                <h3
                  style={{
                    fontSize: "0.8rem",
                    color: "#9ca3af",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  BMI Tracker
                </h3>
                <div className={styles.bmiValue}>22.4</div>
                <div className={styles.bmiTag}>Normal</div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "4px",
                    marginTop: "2rem",
                    alignItems: "flex-end",
                    height: "80px",
                  }}
                >
                  <div
                    style={{
                      width: "12px",
                      background: "#f3f4f6",
                      height: "40%",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                  <div
                    style={{
                      width: "12px",
                      background: "#bbf7d0",
                      height: "60%",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                  <div
                    style={{
                      width: "12px",
                      background: "#22c55e",
                      height: "80%",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                  <div
                    style={{
                      width: "12px",
                      background: "#f3f4f6",
                      height: "50%",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                  <div
                    style={{
                      width: "12px",
                      background: "#f3f4f6",
                      height: "45%",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.featureSection}`}>
        <div className={styles.centerTitle}>
          <h2 className={styles.sectionTitle}>Fitur Utama</h2>
        </div>

        <div className={styles.featureGrid}>
          <FeatureCard
            icon={<Calculator size={24} />}
            bgColor="#16a34a"
            title="Hitung BMI Otomatis"
            desc="Masukkan tinggi dan berat badan, hasil BMI langsung ditampilkan."
          />
          <FeatureCard
            icon={<Activity size={24} />}
            bgColor="#eab308"
            title="Kategori BMI"
            desc="Mengetahui status tubuh: kurus, normal, overweight, atau obesitas."
          />
          <FeatureCard
            icon={<TrendingUp size={24} />}
            bgColor="#3b82f6"
            title="Pantau Perkembangan"
            desc="Membantu memantau perubahan BMI secara berkala."
          />
          x
          <FeatureCard
            icon={<Lock size={24} />}
            bgColor="#10b981"
            title="Akun Aman & Pribadi"
            desc="Data tersimpan aman dan hanya dapat diakses oleh pengguna."
          />
        </div>
      </section>

      <footer className={styles.footer}>
        &copy; 2026 BMI Tracker. All rights reserved.
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  bgColor,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bgColor: string;
}) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.iconBox} style={{ backgroundColor: bgColor }}>
        {icon}
      </div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc}</p>
      </div>
    </div>
  );
}
