"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import styles from "./profile.module.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<"MALE" | "FEMALE">("MALE");
  const [birthDate, setBirthDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    // hapus token
    localStorage.removeItem("token");
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

    window.location.href = "/login";
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const [p, h] = await Promise.all([
        api.get("/profile/me"),
        api.get("/bmi/latest"),
      ]);

      setProfile(p.data);

      if (p.data) {
        setFullName(p.data.fullName);
        setGender(p.data.gender);
      }
      
      if (p.data) {
      setFullName(p.data.fullName);
      setGender(p.data.gender);

      if (p.data.birthDate) {
        const date = new Date(p.data.birthDate);
        const formatted = date.toISOString().split("T")[0];
        setBirthDate(formatted);
      }
    }
  };

  fetchProfile();
}, []);

  if (!profile) {
    return <p className={styles.loading}>Memuat profil...</p>;
  }

  const handleSave = async () => {
    if (!birthDate) {
      alert("Tanggal lahir wajib diisi");
      return;
    }

    try {
      setLoading(true);

      await api.put("/profile", {
        fullName,
        gender,
        birthDate: new Date(birthDate).toISOString(),
      });

      alert("Profil berhasil diperbarui");
    } catch (err) {
      console.error(err);
      alert("Gagal memperbarui profil");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Profil Saya</h1>
        <p>Update informasi profil Anda di sini.</p>
      </div>

      <div className={styles.card}>
        <div className={styles.left}>
          <div className={styles.avatarCircle}>
            <img
              src={
                gender === "FEMALE" ? "/avatar-female.png" : "/avatar-male.png"
              }
              alt="Avatar"
            />
          </div>

          <h3>Profil Saya</h3>
          <p>Update informasi profil Anda di sini.</p>
        </div>

        <div className={styles.right}>
          <div className={styles.formGrid}>
            <label className={styles.field}>
              <span>Nama Lengkap</span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </label>

            <label className={styles.field}>
              <span>Jenis Kelamin</span>
              <div className={styles.genderWrap}>
                <button
                  type="button"
                  className={`${styles.genderBtn} ${
                    gender === "FEMALE" ? styles.active : ""
                  }`}
                  onClick={() => setGender("FEMALE")}
                >
                  Wanita
                </button>

                <button
                  type="button"
                  className={`${styles.genderBtn} ${
                    gender === "MALE" ? styles.active : ""
                  }`}
                  onClick={() => setGender("MALE")}
                >
                  Pria
                </button>
              </div>
            </label>

            <label className={styles.field}>
              <span>Tanggal Lahir</span>

              <div className={styles.inputWrap}>
                <input
                  type="date"
                  className={styles.input}
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                />
              </div>
            </label>
          </div>

          <button
            className={styles.saveBtn}
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </button>

          <button
            className={styles.logoutBtn}
            onClick={() => setShowLogout(true)}
          >
            Logout
          </button>
          {showLogout && (
            <div className={styles.modalOverlay}>
              <div className={styles.modal}>
                <h3>Keluar dari akun?</h3>
                <p>
                  Anda akan keluar dan perlu login kembali untuk mengakses
                  aplikasi.
                </p>

                <div className={styles.modalActions}>
                  <button
                    className={styles.cancelBtn}
                    onClick={() => setShowLogout(false)}
                  >
                    Batal
                  </button>

                  <button className={styles.confirmBtn} onClick={handleLogout}>
                    Ya, Logout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
