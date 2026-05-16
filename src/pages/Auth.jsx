import React, { useState } from 'react';
import { LogIn, Lock, User, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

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

    // Simulasi pemeriksaan kredensial frontend selama 1 detik
    setTimeout(() => {
      if (!username.trim() || !password.trim()) {
        setError('Username dan password tidak boleh kosong!');
        setIsLoading(false);
        return;
      }

      // Validasi Tiruan sesuai pembagian 2 Role
      if (username === 'admin' && password === 'admin123') {
        onLoginSuccess({ username, role: 'Admin', token: 'mock-token-admin' });
      } else if (username === 'staff' && password === 'staff123') {
        onLoginSuccess({ username, role: 'User', token: 'mock-token-user' });
      } else {
        setError('Kredensial salah! Gunakan (admin/admin123) atau (staff/staff123)');
      }
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-0 sm:p-6 md:p-12 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Container Utama Split Screen */}
      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-none sm:rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[80vh]">
        
        {/* ================= BAGIAN KIRI: LANDING PAGE INFO ================= */}
        <div className="lg:col-span-7 bg-gradient-to-br from-slate-900 via-slate-850 to-slate-950 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Efek Cahaya Dekoratif di Background */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600 rounded-full blur-[128px] opacity-20 pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-slate-700 rounded-full blur-[96px] opacity-40 pointer-events-none"></div>

          {/* Header Landing Page */}
          <div className="z-10">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl font-black text-red-600 tracking-tighter uppercase">SHISEIDO</span>
              <span className="text-slate-500 font-light text-xl">|</span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">Internal Platform</span>
            </div>
            <h2 className="text-sm font-semibold tracking-widest text-red-500 uppercase mt-4">Bot Automation System</h2>
          </div>

          {/* Konten Utama Terkait Proyek e-BPOM */}
          <div className="my-auto pt-8 pb-12 z-10 max-w-xl">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Revolutionize e-BPOM Submissions: <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Efficiency & Compliance.</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
              PT. Shiseido Cosmetics Indonesia presents the automated solution for SKI-SHSD form parsing and direct submission to the e-BPOM portal. Simplify COA & MSDS looping with our secure, compliant bot.
            </p>

            {/* Poin-Poin Fitur Keunggulan Sistem (Sesuai Cakupan WBS) */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 font-medium">Automated CSV Data Extraction & Instant Validation Preview</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 font-medium">Playwright Worker Loop Browser untuk Input Berkas Otomatis</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 font-medium">Real-time Task Monitoring & Role-Based Access Security</span>
              </div>
            </div>
          </div>

          {/* Footer Landing Page */}
          <div className="z-10 text-xs text-slate-500 border-t border-slate-800/60 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>Agile Iterative Development © 2026</span>
            <span className="text-slate-400">Compliant with e-BPOM Portal Requirements</span>
          </div>
        </div>

        {/* ================= BAGIAN KANAN: FORM LOGIN INTERAKTIF ================= */}
        <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="w-full max-w-sm mx-auto">
            
            {/* Judul Form */}
            <div className="mb-8">
              <div className="inline-flex p-3 bg-red-50 rounded-2xl text-red-600 mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Sign In</h2>
              <p className="text-gray-500 text-xs mt-1">Silakan masuk menggunakan akun kredensial internal Anda.</p>
            </div>

            {/* Kotak Pesan Error */}
            {error && (
              <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs rounded-r-xl font-medium animate-shake">
                {error}
              </div>
            )}

            {/* Input Form Login */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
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
                    className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50/50 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-600 transition-all placeholder-gray-400"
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
                  className="block w-full px-3 py-3 border border-gray-200 rounded-xl bg-gray-50/50 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/10 focus:border-red-600 transition-all cursor-pointer font-medium"
                  disabled={isLoading}
                >
                  <option value="User">User (Importir / Staff)</option>
                  <option value="Admin">Admin Sistem</option>
                </select>
              </div>

              {/* Opsi Tambahan Bawah Form */}
              <div className="flex items-center justify-between pt-1 text-xs">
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