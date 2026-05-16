import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';

// Kita tambahkan { currentPage } di dalam parameter agar judulnya bisa berubah otomatis
export default function Navbar({ user, currentPage }) {
  
  // Fungsi sederhana untuk mengubah text judul di navbar sesuai halaman aktif
  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'Dashboard';
      case 'pengajuan': return 'Pengajuan';
      case 'users': return 'Manajemen User';
      case 'logs': return 'Log Aktivitas';
      default: return 'Dashboard';
    }
  };

  // Mengambil inisial nama secara otomatis (misal: Asror Alva -> AA)
  const getInitials = (name) => {
    if (!name) return 'US';
    const words = name.split(' ');
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-8 shrink-0 font-sans">
      
      {/* Kiri: Judul Halaman Aktif (Sekarang sudah Otomatis Berubah!) */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight capitalize">
          {getPageTitle()}
        </h2>
        <p className="text-[11px] text-gray-400 mt-0.5">e-BPOM Automation System • Selasa, 14 Oktober 2025</p>
      </div>

      {/* Kanan: Profil User */}
      <div className="flex items-center space-x-4">
        
        {/* Lonceng Notifikasi */}
        <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profil & Avatar */}
        <div className="flex items-center space-x-3 pl-2 border-l border-gray-100">
          {/* Avatar Inisial Otomatis */}
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700 text-sm tracking-wide uppercase">
            {getInitials(user?.username)}
          </div>
          <div className="text-left hidden sm:block">
            {/* Nama diambil dari database login */}
            <h4 className="text-xs font-bold text-gray-900 leading-tight">
              {user?.username || 'User Staff'}
            </h4>
            {/* Role diambil dari database login */}
            <span className="inline-block px-2 py-0.5 mt-0.5 bg-gray-100 border border-gray-200 rounded text-[9px] font-bold text-gray-500 tracking-wide uppercase">
              {user?.role || 'Staff'}
            </span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>

      </div>

    </header>
  );
}