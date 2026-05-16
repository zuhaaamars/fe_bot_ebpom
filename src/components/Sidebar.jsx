import React, { useState } from 'react';
import { LayoutDashboard, FileText, Users, Activity, LogOut, ChevronRight, UploadCloud, PlayCircle, Menu, X } from 'lucide-react';

export default function Sidebar({ user, currentPage, setCurrentPage, onLogout }) {
  // State untuk melacak apakah menu dropdown pengajuan sedang terbuka/tertutup
  const [isPengajuanOpen, setIsPengajuanOpen] = useState(false);
  // State baru untuk mengontrol buka/tutup sidebar di layar HP
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const togglePengajuan = () => {
    setIsPengajuanOpen(!isPengajuanOpen);
  };

  return (
    <>
      {/* ================= TOMBOL HAMBURGER (Hanya muncul di Layar HP/Tablet) ================= */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-5 left-4 z-50 p-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl shadow-md hover:bg-gray-50 active:bg-gray-100 transition-all"
        title="Buka Menu"
      >
        {isMobileOpen ? <X className="w-5 h-5 text-[#E2001A]" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* ================= BACKGROUND OVERLAY (Mencegah klik luar saat sidebar HP aktif) ================= */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-35 animate-fadeIn"
        ></div>
      )}

      {/* ================= CONTAINER SIDEBAR MAIN ================= */}
      <div className={`
        fixed inset-y-0 left-0 z-40 lg:static lg:flex flex-col w-64 bg-white border-r border-gray-100 h-screen shrink-0 font-sans antialiased transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* HEADER LOGO: Shiseido Minimalist Luxury Style */}
        <div className="p-8 border-b border-gray-100 flex items-center space-x-3.5 relative">
          <div className="w-9 h-9 bg-[#E2001A] rounded-full flex items-center justify-center font-light text-white text-sm tracking-wider shadow-sm shrink-0">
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
          
          {/* Tombol Close Tambahan khusus di dalam Sidebar Mobile */}
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden absolute right-4 top-8 p-1 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* AREA NAVIGASI */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          
          {/* 1. Menu Dashboard */}
          <button
            onClick={() => { setCurrentPage('dashboard'); setIsMobileOpen(false); }}
            className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
              currentPage === 'dashboard'
                ? 'text-[#E2001A] bg-red-50/60 font-bold' 
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
            }`}
          >
            <span className={`mr-3.5 shrink-0 ${currentPage === 'dashboard' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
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
                <span className={`mr-3.5 shrink-0 ${currentPage === 'upload_dokumen' || currentPage === 'monitoring' ? 'text-gray-700' : 'text-gray-400'}`}>
                  <FileText className="w-4 h-4" />
                </span>
                <span>Pengajuan</span>
              </div>
              <ChevronRight 
                className="w-3.5 h-3.5 transition-transform duration-200 text-gray-400 shrink-0" 
                style={{ transform: isPengajuanOpen ? 'rotate(90deg)' : 'rotate(0deg)' }} 
              />
            </button>

            {/* Isi Sub-Menu Pengajuan */}
            {isPengajuanOpen && (
              <div className="mt-1 ml-4 pl-2 border-l border-gray-100 space-y-1">
                
                {/* Sub-menu 1: Formulir & Upload Dokumen */}
                <button
                  onClick={() => { setCurrentPage('upload_dokumen'); setIsMobileOpen(false); }}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-150 ${
                    currentPage === 'upload_dokumen'
                      ? 'text-[#E2001A] bg-red-50/40 font-bold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/30'
                  }`}
                >
                  <UploadCloud className={`w-3.5 h-3.5 mr-2.5 shrink-0 ${currentPage === 'upload_dokumen' ? 'text-[#E2001A]' : 'text-gray-400'}`} />
                  <span className="truncate">Formulir & Upload Dokumen</span>
                </button>

                {/* Sub-menu 2: Monitoring */}
                <button
                  onClick={() => { setCurrentPage('monitoring'); setIsMobileOpen(false); }}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-150 ${
                    currentPage === 'monitoring'
                      ? 'text-[#E2001A] bg-red-50/40 font-bold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/30'
                  }`}
                >
                  <PlayCircle className={`w-3.5 h-3.5 mr-2.5 shrink-0 ${currentPage === 'monitoring' ? 'text-[#E2001A]' : 'text-gray-400'}`} />
                  <span>Monitoring</span>
                </button>

              </div>
            )}
          </div>

          {/* 3. Menu Manajemen User & Logs */}
          {(user?.role === 'Admin' || user?.role === 'Super Admin') && (
            <>
              <button
                onClick={() => { setCurrentPage('users'); setIsMobileOpen(false); }}
                className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  currentPage === 'users'
                    ? 'text-[#E2001A] bg-red-50/60 font-bold' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
                }`}
              >
                <span className={`mr-3.5 shrink-0 ${currentPage === 'users' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
                  <Users className="w-4 h-4" />
                </span>
                <span>Manajemen User</span>
              </button>

              <button
                onClick={() => { setCurrentPage('logs'); setIsMobileOpen(false); }}
                className={`w-full flex items-center px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  currentPage === 'logs'
                    ? 'text-[#E2001A] bg-red-50/60 font-bold' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
                }`}
              >
                <span className={`mr-3.5 shrink-0 ${currentPage === 'logs' ? 'text-[#E2001A]' : 'text-gray-400'}`}>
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
            <LogOut className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span>Logout</span>
          </button>
        </div>

      </div>
    </>
  );
}