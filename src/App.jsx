import React, { useState } from 'react';
import Auth from './pages/Auth'; 
import Sidebar from './components/Sidebar'; 
import Navbar from './components/Navbar'; 

// USER
import Dashboard from './pages/User/Dashboard'; 
import UploadDokumen from './pages/User/UploadDokumen';
import Monitoring from './pages/User/Monitoring';

// ADMIN
import ManajemenUser from './pages/Admin/Users';
import LogAktivitas from './pages/Admin/Logs';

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
          
          {/* HALAMAN STAFF */}
          {currentPage === 'dashboard' && <Dashboard user={user} />}
          {currentPage === 'upload_dokumen' && <UploadDokumen />}
          {currentPage === 'monitoring' && <Monitoring />}

          {/* HALAMAN GENERAL Admin */}
          {currentPage === 'users' && user.role === 'Admin' && (<ManajemenUser />)}
          {currentPage === 'logs' && user.role === 'Admin' && (<LogAktivitas />)}

        </main>
      </div>
    </div>
  );
}