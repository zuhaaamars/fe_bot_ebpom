import React, { useState } from 'react';
import Auth from './pages/Auth'; 
import Sidebar from './components/Sidebar'; 
import Navbar from './components/Navbar'; 

// IMPORT HALAMAN UTAMA (Pastikan nama folder 'user' atau 'User' sesuai di komputer kamu)
import Dashboard from './pages/User/Dashboard'; 
import UploadDokumen from './pages/user/UploadDokumen';
import Monitoring from './pages/user/Monitoring';

export default function App() {
  // State untuk menyimpan data user yang sedang login (null berarti belum login)
  const [user, setUser] = useState(null);
  
  // State untuk menentukan halaman mana yang sedang aktif
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Fungsi callback saat user berhasil login dari komponen Auth
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard'); // Otomatis diarahkan ke dashboard setelah masuk
  };

  // Fungsi untuk menangani aksi logout
  const handleLogout = () => {
    setUser(null);
  };

  // ================= PROTEKSI GERBANG UTAMA =================
  // Jika belum login, aplikasi hanya akan merender halaman Authentication (Login/Landing)
  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* 1. SIDEBAR (KIRI) - Menampilkan navigasi dropdown ala Shiseido Group */}
      <Sidebar 
        user={user} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onLogout={handleLogout} 
      />

      {/* 2. AREA KONTEN UTAMA (KANAN) */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* NAVBAR - Header bagian atas dinamis (mengikuti profil user & judul halaman) */}
        <Navbar user={user} currentPage={currentPage} />

        {/* CONTAINER ROUTING KOMPONEN HALAMAN */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 text-gray-700 bg-gray-50">
          
          {/* HALAMAN GENERAL STAFF */}
          {currentPage === 'dashboard' && <Dashboard user={user} />}
          {currentPage === 'upload_dokumen' && <UploadDokumen />}
          {currentPage === 'monitoring' && <Monitoring />}

          {/* HALAMAN GENERAL STAFF */}
          {/* D. Halaman Manajemen User */}
          {currentPage === 'users' && (user.role === 'Admin' || user.role === 'Super Admin') && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-2 text-gray-900">Manajemen Akun Pengguna</h2>
              <p className="text-sm text-gray-500 mb-4">
                Halaman khusus Administrator untuk mendaftarkan akun baru, mengubah hak akses, atau membekukan akun staff importir.
              </p>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center text-gray-400 text-xs">
                Daftar Tabel Manajemen User & Role Access Control
              </div>
            </div>
          )}

          {/* E. Halaman Log Aktivitas Sistem */}
          {currentPage === 'logs' && (user.role === 'Admin' || user.role === 'Super Admin') && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-2 text-gray-900">Log Aktivitas Sistem</h2>
              <p className="text-sm text-gray-500 mb-4">
                Rekaman jejak digital transaksi komparasi, audit upload berkas kotor, dan seluruh aktivitas krusial sistem.
              </p>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center text-gray-400 text-xs">
                Audit Trail Log & System Activity History
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}