import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/Tabs";
import { Image as ImageIcon, StickyNote, Calendar as CalendarIcon, Lock } from "lucide-react";
import KenanganPhotoGallery from "../components/KenanganPhotoGallery";
import KenanganMemoryBoard from "../components/KenanganMemoryBoard";
import KenanganTimeline from "../components/KenanganTimeline";
import styles from "./kenangan-kita.module.css";

export default function KenanganKita() {
  // State untuk menyimpan input user dan status halaman
  const [inputPassword, setInputPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // PASSWORD SUDAH DIATUR SESUAI PERMINTAANMU
  const PASSWORD_RAHASIA = "maypakhri"; 

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPassword === PASSWORD_RAHASIA) {
      setIsUnlocked(true);
      setErrorMessage("");
    } else {
      setErrorMessage("Password salah, coba ingat-ingat lagi! 😢");
    }
  };

  // 1. TAMPILAN HALAMAN SAAT MASIH TERKUNCI (BOX UNGU-PUTIH)
  if (!isUnlocked) {
    return (
      <div className={styles.container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', backgroundColor: '#fcf8f6' }}>
        <div style={{ background: '#fff', padding: '40px 30px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '420px', width: '100%', border: '1px solid #f0e6e3' }}>
          
          {/* Ikon Gembok Minimalis */}
          <div style={{ marginBottom: '20px', color: '#b2b5e0' }}>
            <Lock size={44} style={{ margin: '0 auto', strokeWidth: 1.5 }} />
          </div>
          
          {/* Judul & Teks Ajakan */}
          <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '26px', marginBottom: '12px', color: '#3a3d66', fontWeight: '600' }}>
            Masukkan Password Rahasia
          </h2>
          <p style={{ fontSize: '14px', color: '#7a7d99', marginBottom: '25px', lineHeight: '1.5', fontStyle: 'italic' }}>
            Buku kenangan ini digembok. Masukkan password rahasia kita untuk membukanya!
          </p>
          
          {/* Form Input Password */}
          <form onSubmit={handleVerifyPassword}>
            <input 
              type="password" 
              placeholder="Password..." 
              value={inputPassword}
              onChange={(e) => setInputPassword(e.target.value)}
              style={{ width: '100%', padding: '14px 16px', borderRadius: '25px', border: '1px solid #dcdde8', marginBottom: '12px', boxSizing: 'border-box', textAlign: 'center', fontSize: '15px', outline: 'none', backgroundColor: '#fafafa' }}
            />
            
            {/* Pesan Error jika Salah */}
            {errorMessage && <p style={{ color: '#e05c5c', fontSize: '13px', marginBottom: '15px', fontWeight: '500' }}>{errorMessage}</p>}
            
            {/* Tombol Buka */}
            <button 
              type="submit" 
              style={{ width: '100%', padding: '14px', backgroundColor: '#c2c4ebd6', color: '#3a3d66', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: '600', fontSize: '15px', transition: 'all 0.3s ease', boxShadow: '0 4px 12px rgba(194, 196, 235, 0.3)' }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#b2b5e0')}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#c2c4ebd6')}
            >
              Buka Kenangan
            </button>
          </form>
          
          {/* Link Kembali di bagian bawah */}
          <p style={{ marginTop: '20px', fontSize: '13px', color: '#9a9cb3', cursor: 'pointer' }}>
            Kembali ke Halaman Depan
          </p>
        </div>
      </div>
    );
  }

  // 2. TAMPILAN UTAMA JIKA PASSWORD SUDAH BENAR
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Kenangan Kita</h1>
      <Tabs defaultValue="galeri" className={styles.tabs}>
        <div className={styles.tabsListWrapper}>
          <TabsList className={styles.tabsList}>
            <TabsTrigger value="galeri">
              <ImageIcon size={16} className={styles.tabIcon} /> Galeri Foto
            </TabsTrigger>
            <TabsTrigger value="memori">
              <StickyNote size={16} className={styles.tabIcon} /> Papan Memori
            </TabsTrigger>
            <TabsTrigger value="timeline">
              <CalendarIcon size={16} className={styles.tabIcon} /> Timeline
            </TabsTrigger>
          </TabsList>
        </div>
        
        <div className={styles.tabContentContainer}>
          <TabsContent value="galeri">
            <KenanganPhotoGallery />
          </TabsContent>
          
          <TabsContent value="memori">
            <KenanganMemoryBoard />
          </TabsContent>
          
          <TabsContent value="timeline">
            <KenanganTimeline />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}