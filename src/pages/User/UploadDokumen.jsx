import React, { useState } from 'react';
import { HelpCircle, Upload, Play } from 'lucide-react';

export default function UploadDokumen() {
  // State manajemen alur ('upload' -> 'file_ready' -> 'preview')
  const [step, setStep] = useState('upload'); 
  const [csvName, setCsvName] = useState('');
  const [zipName, setZipName] = useState('');
  
  // State untuk mengontrol kemunculan Modal Dialog (Pop-up)
  const [modalType, setModalType] = useState(null); // bisa berisi: null, 'success', atau 'failed'

  // Fungsi simulasi pilih berkas untuk demo presentasi cepat
  const simulateFileSelection = (type) => {
    if (type === 'csv') setCsvName('template_upload_SKI_001.csv');
    if (type === 'zip') setZipName('Dokumen_Pelengkap_upload_SKI_001.zip');
    setStep('file_ready');
  };

  const resetUpload = () => {
    setCsvName('');
    setZipName('');
    setStep('upload');
    setModalType(null);
  };

  return (
    <div className="space-y-6 font-sans pb-10 max-w-5xl mx-auto antialiased relative px-1 sm:px-0">
      
      {/* BANNER INFORMASI UTAMA */}
      <div className="bg-[#D9D9D9]/40 border border-gray-300 rounded-xl p-4 md:p-5 text-xs md:text-[13px] text-gray-800 font-medium leading-relaxed flex items-start space-x-3 shadow-sm">
        <HelpCircle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
        <div className="text-left">
          <span>Sebelum melakukan proses upload, pastikan folder CSV dan ZIP sudah disiapkan dengan format yang benar. Berikut adalah </span>
          <a href="#template" className="text-blue-600 hover:text-blue-800 underline font-semibold mx-0.5">template Excel</a>
          <span> yang digunakan untuk pengisian data — jangan lupa ubah formatnya ke CSV (Comma Delimited) sebelum diunggah ke sistem. Berikut adalah panduan lengkap melalui </span>
          <a href="#tutorial" className="text-blue-600 hover:text-blue-800 underline font-semibold mx-0.5">video tutorial</a>.
        </div>
      </div>

      {/* ===================================================================
          STATE 1 & 2: AREA UTAMA UPLOAD KOSONG / LIST FILE READY (Gambar 2 & 3)
          =================================================================== */}
      {(step === 'upload' || step === 'file_ready') && (
        <div className="bg-[#D9D9D9]/50 border border-gray-200 rounded-2xl p-6 md:p-10 min-h-[350px] md:min-h-[380px] flex flex-col items-center justify-center text-center shadow-sm">
          
          <h3 className="text-lg md:text-xl font-bold text-gray-900 tracking-wide leading-snug mb-8">
            Upload Folder CSV & ZIP <br /> ke Sistem Bot SKI
          </h3>

          {/* Jika Belum Ada Berkas yang Dipilih */}
          {step === 'upload' && (
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
              <button 
                onClick={() => simulateFileSelection('csv')}
                className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-3 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md uppercase tracking-wider transition-all"
              >
                <Upload className="w-4 h-4" />
                <span>Upload CSV</span>
              </button>
              <button 
                onClick={() => simulateFileSelection('zip')}
                className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-3 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md uppercase tracking-wider transition-all"
              >
                <Upload className="w-4 h-4" />
                <span>Upload ZIP</span>
              </button>
            </div>
          )}

          {/* TAMPILAN GAMBAR 3: File Terpilih & Siap Diunggah */}
          {step === 'file_ready' && (
            <div className="w-full max-w-xl space-y-3">
              {/* Baris CSV */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white/90 border border-gray-400 px-4 py-3 sm:py-2.5 rounded-md text-xs font-bold text-gray-900 shadow-sm gap-2 text-left">
                <span className="truncate w-full sm:max-w-[70%]">{csvName || 'template_upload_SKI_001.csv'}</span>
                <div className="flex space-x-4 shrink-0 self-end sm:self-auto">
                  <button className="text-yellow-600 hover:text-yellow-700">Edit</button>
                  <button onClick={resetUpload} className="text-red-600 hover:text-red-700">Delete</button>
                </div>
              </div>

              {/* Baris ZIP */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white/90 border border-gray-400 px-4 py-3 sm:py-2.5 rounded-md text-xs font-bold text-gray-900 shadow-sm gap-2 text-left">
                <span className="truncate w-full sm:max-w-[70%]">{zipName || 'Dokumen_Pelengkap_upload_SKI_001.zip'}</span>
                <div className="flex space-x-4 shrink-0 self-end sm:self-auto">
                  <button className="text-yellow-600 hover:text-yellow-700">Edit</button>
                  <button onClick={resetUpload} className="text-red-600 hover:text-red-700">Delete</button>
                </div>
              </div>

              {/* Tombol Konfirmasi Unggah */}
              <div className="pt-6">
                <button
                  onClick={() => setStep('preview')}
                  className="w-full sm:w-auto px-14 py-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-lg shadow-md tracking-wider transition-all"
                >
                  Unggah
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
          STATE 3: PREVIEW DATA (Gambar 4, Gambar 4Preview & Gambar 5)
          =================================================================== */}
      {step === 'preview' && (
        <div className="bg-[#D9D9D9]/50 border border-gray-200 rounded-2xl p-4 md:p-6 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-900 tracking-tight text-left">Preview Data</h3>

          {/* TABEL LIST VERIFIKASI BARANG - Ditambahkan pembungkus scroll agar tabel aman di HP */}
          <div className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs min-w-[550px]">
                <thead>
                  <tr className="bg-black text-white font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4 text-center w-12">No</th>
                    <th className="py-3.5 px-6">Preview Data</th>
                    <th className="py-3.5 px-6 text-center w-32">Status</th>
                    <th className="py-3.5 px-6 text-center w-32">Action</th>
                  </tr>
                </thead>
                <tbody className="font-semibold text-gray-800">
                  <tr className="border-b border-gray-200">
                    <td className="py-3 px-4 text-center font-bold">1</td>
                    <td className="py-3 px-6 text-gray-900">Pengajuan Barang 1</td>
                    <td className="py-3 px-6 text-center">
                      <span className="inline-block px-5 py-1 bg-[#EAB308] text-white rounded-md text-[10px] font-bold shadow-xs">Berhasil</span>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <button onClick={() => setModalType('success')} className="px-5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-md text-[10px] font-bold transition-all">Ajukan</button>
                    </td>
                  </tr>
                  <tr className="bg-gray-100/60 border-b border-gray-200">
                    <td className="py-3 px-4 text-center font-bold">2</td>
                    <td className="py-3 px-6 text-gray-900">Pengajuan Barang 2</td>
                    <td className="py-3 px-6 text-center">
                      <span className="inline-block px-6 py-1 bg-[#DC2626] text-white rounded-md text-[10px] font-bold shadow-xs">Gagal</span>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <button onClick={() => setModalType('failed')} className="px-5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-md text-[10px] font-bold transition-all">Ajukan</button>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-3 px-4 text-center font-bold">3</td>
                    <td className="py-3 px-6 text-gray-900">Pengajuan Barang 3</td>
                    <td className="py-3 px-6 text-center">
                      <span className="inline-block px-6 py-1 bg-[#DC2626] text-white rounded-md text-[10px] font-bold shadow-xs">Gagal</span>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <button onClick={() => setModalType('failed')} className="px-5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-md text-[10px] font-bold transition-all">Ajukan</button>
                    </td>
                  </tr>
                  <tr className="bg-gray-100/60">
                    <td className="py-3 px-4 text-center font-bold">4</td>
                    <td className="py-3 px-6 text-gray-900">Pengajuan Barang 4</td>
                    <td className="py-3 px-6 text-center">
                      <span className="inline-block px-5 py-1 bg-[#EAB308] text-white rounded-md text-[10px] font-bold shadow-xs">Berhasil</span>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <button onClick={() => setModalType('success')} className="px-5 py-1 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-md text-[10px] font-bold transition-all">Ajukan</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* KOTAK SUB-PREVIEW FIELD DETAIL (Sesuai Gambar 4 & Gambar 6) */}
          <div className="border border-gray-300 rounded-lg p-4 md:p-5 bg-white/70 space-y-4">
            <div className="border border-gray-400 rounded-md p-4 text-center bg-gray-50/50">
              <div className="font-bold text-gray-800 text-xs border-b border-gray-300 pb-2 mb-4 uppercase tracking-wider">NAMA FIELD</div>
              <div className="text-gray-500 font-bold text-sm tracking-widest py-6">ISI FIELD</div>
            </div>

            <div className="border border-gray-400 rounded-md p-4 md:p-5 bg-gray-50/50">
              <div className="font-bold text-gray-800 text-xs text-center border-b border-gray-300 pb-2 mb-3 uppercase tracking-wide">
                List Dokumen Pelengkap <br /> <span className="text-[10px] text-gray-500 font-medium">(COA, Surat Pernyataan, etc)</span>
              </div>
              <ul className="text-xs font-bold text-gray-700 space-y-1.5 pl-4 list-decimal max-w-sm mx-auto text-left">
                <li>COA_Shiseido_JPN_1.pdf</li>
                <li>COA_Shiseido_JPN_2.pdf</li>
                <li>SP_Shiseido_JPN_1.pdf</li>
                <li>SP_Shiseido_JPN_2.pdf</li>
              </ul>
            </div>
          </div>

          {/* DUA BUTTON SIMULASI AKSI UTAMA DI BAWAH KONTEN PREVIEW */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2 w-full">
            <button
              onClick={() => setModalType('success')}
              className="flex items-center justify-center space-x-2 w-full sm:w-48 py-2.5 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-lg shadow-md tracking-wider transition-all"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Simulasi Run (Sukses)</span>
            </button>
            <button
              onClick={() => setModalType('failed')}
              className="flex items-center justify-center space-x-2 w-full sm:w-48 py-2.5 bg-gray-700 hover:bg-gray-800 text-white font-bold text-xs rounded-lg shadow-md tracking-wider transition-all"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Simulasi Run (Gagal)</span>
            </button>
          </div>
          
          <button onClick={resetUpload} className="text-xs text-gray-500 font-bold block mx-auto pt-2 hover:underline">
            Kembali ke Menu Upload
          </button>
        </div>
      )}

      {/* ===================================================================
          STATE 4: POP-UP OVERLAY MODAL (INTERAKTIF MERUJUK GAMBAR 5 & 6)
          =================================================================== */}
      {modalType && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="bg-[#D9D9D9] border-2 border-gray-400 rounded-2xl p-6 md:p-8 max-w-sm w-full text-center shadow-2xl">
            
            {/* KONDISI 1: JIKA SKENARIO BERHASIL / SUCCESS (Gambar 5) */}
            {modalType === 'success' && (
              <>
                <h4 className="text-2xl font-extrabold text-gray-900 tracking-widest uppercase mb-3">
                  SUCCESS
                </h4>
                <p className="text-xs md:text-sm text-gray-800 font-semibold leading-relaxed mb-6">
                  Pengajuan berhasil diproses oleh sistem.
                </p>
                <button
                  onClick={resetUpload}
                  className="w-full py-3 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md tracking-wide uppercase transition-all"
                >
                  Simpan Data Pengajuan SKI
                </button>
              </>
            )}

            {/* KONDISI 2: JIKA SKENARIO GAGAL / ERROR (Gambar 6) */}
            {modalType === 'failed' && (
              <>
                <h4 className="text-2xl font-extrabold text-gray-900 tracking-widest uppercase mb-3">
                  GAGAL
                </h4>
                <p className="text-xs md:text-sm text-gray-800 font-semibold leading-relaxed mb-6">
                  Terjadi kesalahan saat memproses data.
                </p>
                <button
                  onClick={() => setModalType(null)}
                  className="w-full py-3 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md tracking-wide uppercase transition-all"
                >
                  View Monitoring
                </button>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}