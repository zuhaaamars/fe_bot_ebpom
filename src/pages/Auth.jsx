import React, { useState } from 'react';
import { LogIn, Lock, User, ShieldCheck, ArrowRight, CheckCircle2, Bot, FileText, Zap, Globe } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User'); // Default role: User (Importir/Staff)
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulasi pemeriksaan kredensial frontend selama 1.2 detik
    setTimeout(() => {
      if (!username.trim() || !password.trim()) {
        setError('Username dan password tidak boleh kosong!');
        setIsLoading(false);
        return;
      }

      // Validasi Tiruan sesuai pembagian 2 Role (Sesuai dengan akun internal perusahaan)
      if (username === 'admin' && password === 'admin123') {
        onLoginSuccess({ username, role: 'Admin', token: 'mock-token-admin' });
      } else if (username === 'staff' && password === 'staff123') {
        onLoginSuccess({ username, role: 'User', token: 'mock-token-user' });
      } else {
        setError('Kredensial internal salah! Gunakan (admin/admin123) atau (staff/staff123)');
      }
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-0 sm:p-6 md:p-12 font-sans selection:bg-red-500 selection:text-white antialiased">
      
      {/* Container Utama Split Screen */}
      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-none sm:rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[85vh]">
        
        {/* ================= BAGIAN KIRI: KONTEN KONTEN KHUSUS INTERFACES E-BPOM AUTOMATION (UPDATED) ================= */}
        <div className="lg:col-span-7 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          
          {/* Efek Cahaya Dekoratif di Background */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600 rounded-full blur-[140px] opacity-25 pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-slate-800 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

          {/* Header Internal Branding */}
          <div className="z-10">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl font-black text-white tracking-tighter uppercase">SHISEIDO</span>
              <span className="text-red-650 font-light text-xl">|</span>
              <span className="text-[10px] bg-red-950/60 text-red-400 border border-red-900/50 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                Regulatory Compliance Platform
              </span>
            </div>
            <div className="h-[2px] w-12 bg-red-600 mt-3 rounded-full"></div>
          </div>

          {/* Konten Utama: Bedah Alur Kerja Bot & e-BPOM */}
          <div className="my-auto pt-8 pb-8 z-10 max-w-xl text-left">
            <span className="text-[11px] font-extrabold tracking-widest text-red-500 uppercase bg-red-500/10 px-3 py-1 rounded-md border border-red-500/20">
              RPA Worker Engine v3.0
            </span>
            
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-tight leading-tight mt-4 mb-4">
              Otomatisasi Validasi & Pengajuan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-white">
                Dokumen SKI Kosmetik Shiseido
              </span>
            </h1>
            
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-8 font-medium">
              Sistem RPA (Robotic Process Automation) internal PT. Shiseido Cosmetics Indonesia dirancang untuk memproses data manifes impor produk massal secara pararel. Meniadakan proses input manual borang pendaftaran pada portal e-BPOM RI secara akurat dan aman.
            </p>

            {/* Arsitektur & Keunggulan Alur Kerja Sistem */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800/80 pt-6">
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-red-500 mt-0.5 shadow-sm">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Multi-Parsing Berkas</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Ekstraksi berkas SKI format CSV sekaligus mengurai ribuan dokumen COA & MSDS dari arsip ZIP.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-red-500 mt-0.5 shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Playwright Loop Browser</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Simulasi headless browser yang melakukan looping entri formulir langsung ke gerbang e-BPOM.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-red-500 mt-0.5 shadow-sm">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Validasi Pra-Sumbit</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Sistem deteksi dini status berhasil/gagal isian data barang sebelum dikirim guna meminimalisir reject rate.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-red-500 mt-0.5 shadow-sm">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Hak Akses Berlapis</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Pemisahan fungsionalitas kerja antara Staff Operasional Impor dengan Administrator Sistem Log.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Footer Landing Page */}
          <div className="z-10 text-[11px] text-slate-500 border-t border-slate-900 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 font-medium">
            <span>PT. Shiseido Cosmetics Indonesia © 2026</span>
            <span className="text-slate-400 bg-slate-900/80 px-2 py-0.5 border border-slate-850 rounded">Sesuai Regulasi Standard BPOM RI</span>
          </div>
        </div>

        {/* ================= BAGIAN KANAN: FORM LOGIN INTERAKTIF (TETAP DIJAGA) ================= */}
        <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="w-full max-w-sm mx-auto">
            
            {/* Judul Form */}
            <div className="mb-8 text-left">
              <div className="inline-flex p-3 bg-red-50 rounded-2xl text-red-600 mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Sign In</h2>
              <p className="text-gray-500 text-xs mt-1">Silakan masuk menggunakan akun kredensial internal Anda.</p>
            </div>

            {/* Kotak Pesan Error */}
            {error && (
              <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs rounded-r-xl font-medium text-left">
                {error}
              </div>
            )}

            {/* Input Form Login */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              {/* Input Username */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Username / Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50/50 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-600 transition-all placeholder-gray-400 font-medium"
                    placeholder="Contoh: admin atau staff"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Input Password */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50/50 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-600 transition-all placeholder-gray-400"
                    placeholder="••••••••"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Pilihan Role Simulasi */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Akses Tingkat Sistem</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="block w-full px-3 py-3 border border-gray-200 rounded-xl bg-gray-50/50 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-600 transition-all cursor-pointer font-bold"
                  disabled={isLoading}
                >
                  <option value="User">User (Importir / Staff)</option>
                  <option value="Admin">Admin Sistem</option>
                </select>
              </div>

              {/* Opsi Tambahan Bawah Form */}
              <div className="flex items-center justify-between pt-1 text-xs font-medium">
                <span className="text-gray-400 hover:text-gray-600 cursor-pointer transition-colors">Request Access</span>
                <span className="text-gray-400 hover:text-gray-600 cursor-pointer transition-colors">Forgot Password?</span>
              </div>

              {/* Tombol Login */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center mt-6 py-3 px-4 rounded-xl shadow-md text-sm font-bold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all disabled:bg-red-400 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>MASUK KE SISTEM</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>

            </form>

            {/* Logo Shiseido Kecil di Bawah Form */}
            <div className="mt-12 text-center border-t border-gray-100 pt-6">
              <span className="text-lg font-black tracking-widest text-slate-300 uppercase">SHISEIDO</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}