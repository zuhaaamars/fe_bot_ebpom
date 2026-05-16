import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';

export default function Navbar({ user, currentPage }) {
  
  // Perbaikan switchcase sinkronisasi dengan sidebar ID (ditambahkan handling upload_dokumen & monitoring)
  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'Dashboard';
      case 'upload_dokumen': return 'Formulir Pengajuan';
      case 'monitoring': return 'Monitoring Bot';
      case 'users': return 'Manajemen User';
      case 'logs': return 'Log Aktivitas';
      default: return 'Dashboard';
    }
  };

  const getInitials = (name) => {
    if (!name) return 'US';
    const words = name.trim().split(' ');
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-4 md:px-8 shrink-0 font-sans">
      
      {/* Kiri: Judul Halaman Aktif (Ditambahkan pl-14 khusus di HP agar judul bergeser manis di kanan tombol hamburger) */}
      <div className="text-left pl-14 lg:pl-0">
        <h2 className="text-base md:text-2xl font-bold text-gray-900 tracking-tight capitalize leading-none">
          {getPageTitle()}
        </h2>
        <p className="text-[9px] md:text-[11px] text-gray-400 mt-1 truncate max-w-[180px] sm:max-w-none">
          e-BPOM Automation System • Selasa, 14 Oktober 2025
        </p>
      </div>

      {/* Kanan: Profil User */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        
        {/* Lonceng Notifikasi */}
        <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full transition-colors relative">
          <Bell className="w-4 h-4 md:w-5 h-5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>

        {/* Profil & Avatar */}
        <div className="flex items-center space-x-2 md:space-x-3 pl-1 md:pl-2 border-l border-gray-100">
          {/* Avatar Inisial */}
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700 text-xs md:text-sm tracking-wide uppercase shrink-0">
            {getInitials(user?.username)}
          </div>
          
          <div className="text-left hidden sm:block max-w-[100px] md:max-w-[150px]">
            <h4 className="text-xs font-bold text-gray-900 leading-tight truncate">
              {user?.username || 'User Staff'}
            </h4>
            <span className="inline-block px-1.5 py-0.5 mt-0.5 bg-gray-100 border border-gray-200 rounded text-[8px] md:text-[9px] font-bold text-gray-500 tracking-wide uppercase">
              {user?.role || 'Staff'}
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        </div>

      </div>

    </header>
  );
}