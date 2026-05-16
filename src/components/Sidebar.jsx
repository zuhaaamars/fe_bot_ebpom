import React, { useState } from 'react';
import { LayoutDashboard, FileText, Users, Activity, LogOut, ChevronRight, UploadCloud, PlayCircle } from 'lucide-react';

export default function Sidebar({ user, currentPage, setCurrentPage, onLogout }) {
  // State untuk melacak apakah menu dropdown pengajuan sedang terbuka/tertutup
  const [isPengajuanOpen, setIsPengajuanOpen] = useState(false);

  const togglePengajuan = () => {
    setIsPengajuanOpen(!isPengajuanOpen);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen shrink-0 font-sans antialiased">
      
      {/* HEADER LOGO: Shiseido Minimalist Luxury Style */}
      <div className="p-8 border-b border-gray-100 flex items-center space-x-3.5">
        <div className="w-9 h-9 bg-[#E2001A] rounded-full flex items-center justify-center font-light text-white text-sm tracking-wider shadow-sm">
          eB
        </div>
        <div>
          <h1 className="font-light tracking-[0.15em] text-gray-900 text-sm uppercase leading-none">
            SHISEIDO
          </h1>
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">
            e-BPOM Automation
          </p>
        </div>
      </div>

      {/* AREA NAVIGASI: Mengikuti Struktur Gambar Prototypemu */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        
        {/* 1. Menu Dashboard */}
        <button
          onClick={() => setCurrentPage('dashboard')}
          className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
            currentPage === 'dashboard'
              ? 'text-[#E2001A] bg-red-50/60 font-bold' 
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
          }`}
        >
          <span className={`mr-3.5 ${currentPage === 'dashboard' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
            <LayoutDashboard className="w-4 h-4" />
          </span>
          <span>Dashboard</span>
        </button>

        {/* 2. Menu Dropdown Pengajuan */}
        <div className="pt-0.5">
          <button
            onClick={togglePengajuan}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
              currentPage === 'upload_dokumen' || currentPage === 'monitoring'
                ? 'text-gray-900 bg-gray-50 font-bold'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
            }`}
          >
            <div className="flex items-center">
              <span className={`mr-3.5 ${currentPage === 'upload_dokumen' || currentPage === 'monitoring' ? 'text-gray-700' : 'text-gray-400'}`}>
                <FileText className="w-4 h-4" />
              </span>
              <span>Pengajuan</span>
            </div>
            {/* Chevron berputar otomatis kebawah saat sub-menu terbuka */}
            <ChevronRight 
              className="w-3.5 h-3.5 transition-transform duration-200 text-gray-400" 
              style={{ transform: isPengajuanOpen ? 'rotate(90deg)' : 'rotate(0deg)' }} 
            />
          </button>

          {/* Isi Sub-Menu Pengajuan */}
          {isPengajuanOpen && (
            <div className="mt-1 ml-4 pl-2 border-l border-gray-100 space-y-1">
              
              {/* Sub-menu 1: Formulir & Upload Dokumen */}
              <button
                onClick={() => setCurrentPage('upload_dokumen')}
                className={`w-full flex items-center px-4 py-2.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-150 ${
                  currentPage === 'upload_dokumen'
                    ? 'text-[#E2001A] bg-red-50/40 font-bold'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/30'
                }`}
              >
                <UploadCloud className={`w-3.5 h-3.5 mr-2.5 ${currentPage === 'upload_dokumen' ? 'text-[#E2001A]' : 'text-gray-400'}`} />
                <span>Formulir & Upload Dokumen</span>
              </button>

              {/* Sub-menu 2: Monitoring */}
              <button
                onClick={() => setCurrentPage('monitoring')}
                className={`w-full flex items-center px-4 py-2.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-150 ${
                  currentPage === 'monitoring'
                    ? 'text-[#E2001A] bg-red-50/40 font-bold'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/30'
                }`}
              >
                <PlayCircle className={`w-3.5 h-3.5 mr-2.5 ${currentPage === 'monitoring' ? 'text-[#E2001A]' : 'text-gray-400'}`} />
                <span>Monitoring</span>
              </button>

            </div>
          )}
        </div>

        {/* 3. Menu Manajemen User (Hanya muncul untuk Admin/Super Admin sesuai gambar Figma) */}
        {(user?.role === 'Admin' || user?.role === 'Super Admin') && (
          <>
            <button
              onClick={() => setCurrentPage('users')}
              className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                currentPage === 'users'
                  ? 'text-[#E2001A] bg-red-50/60 font-bold' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
              }`}
            >
              <span className={`mr-3.5 ${currentPage === 'users' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
                <Users className="w-4 h-4" />
              </span>
              <span>Manajemen User</span>
            </button>

            {/* 4. Menu Log Aktivitas */}
            <button
              onClick={() => setCurrentPage('logs')}
              className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                currentPage === 'logs'
                  ? 'text-[#E2001A] bg-red-50/60 font-bold' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
              }`}
            >
              <span className={`mr-3.5 ${currentPage === 'logs' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
                <Activity className="w-4 h-4" />
              </span>
              <span>Log Aktivitas</span>
            </button>
          </>
        )}

      </nav>

      {/* BUTTON LOGOUT */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 active:bg-gray-100 transition-all shadow-sm uppercase tracking-wider"
        >
          <LogOut className="w-3.5 h-3.5 text-gray-400" />
          <span>Logout</span>
        </button>
      </div>

    </div>
  );
}