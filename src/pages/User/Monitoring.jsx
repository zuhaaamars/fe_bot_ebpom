import React, { useState } from 'react';
import { Search, Filter, Eye, X } from 'lucide-react';

export default function Monitoring() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Semua');
  
  // State baru untuk mengatur kemunculan Pop-up Detail
  const [selectedItem, setSelectedItem] = useState(null); 

  // Data sampel riwayat transaksi pengajuan
  const dummyData = [
    { id: "REQ-2025-001", produk: "Shiseido Lip Gloss White Cream", perusahaan: "PT. Shiseido Cosmetics Indonesia", status: "Berhasil", tanggal: "14 Okt 2025" },
    { id: "REQ-2025-002", produk: "Shiseido Treatment Softener Liquid", perusahaan: "PT. Shiseido Cosmetics Indonesia", status: "Pending", tanggal: "14 Okt 2025" },
    { id: "REQ-2025-003", produk: "Shiseido Ultimune Power Infusing", perusahaan: "PT. Shiseido Cosmetics Indonesia", status: "Gagal", tanggal: "13 Okt 2025" },
    { id: "REQ-2025-004", produk: "Shiseido Synchro Skin Foundation", perusahaan: "PT. Shiseido Cosmetics Indonesia", status: "Berhasil", tanggal: "12 Okt 2025" },
  ];

  // Logika Filter Pencarian & Status Card
  const filteredData = dummyData.filter(item => {
    const matchesSearch = item.produk.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'Semua' || item.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const countStatus = (status) => dummyData.filter(item => item.status === status).length;

  return (
    <div className="space-y-6 font-sans pb-10 max-w-5xl mx-auto antialiased relative px-1 sm:px-0">
      
      {/* ================= HEADER HALAMAN ================= */}
      <div className="text-left">
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Monitoring</h2>
        <p className="text-xs text-gray-500 mt-1">Pantau status pengajuan dokumen impor Anda</p>
      </div>

      {/* ================= BARIS FILTER & PENCARIAN ================= */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </span>
          <input
            type="text"
            placeholder="Cari berdasarkan nama produk, perusahaan, atau ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#D9D9D9]/40 border border-gray-300 rounded-lg text-xs font-medium placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>

        <div className="relative w-full sm:w-48">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Filter className="h-3.5 w-3.5 text-gray-400" />
          </span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 bg-[#D9D9D9]/40 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
          >
            <option value="Semua">Filter by Status</option>
            <option value="Berhasil">Berhasil</option>
            <option value="Pending">Pending</option>
            <option value="Gagal">Gagal</option>
          </select>
        </div>
      </div>

      {/* ================= TIGA CARD UTAMA SUMMARY STATUS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <button 
          onClick={() => setSelectedStatus(selectedStatus === 'Berhasil' ? 'Semua' : 'Berhasil')}
          className={`bg-[#D9D9D9]/50 border rounded-xl p-6 md:p-8 text-center transition-all shadow-sm flex flex-col items-center justify-center min-h-[100px] md:min-h-[120px] ${selectedStatus === 'Berhasil' ? 'border-green-500 ring-2 ring-green-100 bg-green-50/20' : 'border-gray-300 hover:border-gray-400'}`}
        >
          <span className="text-sm font-bold text-gray-900 tracking-wide mb-1">Berhasil</span>
          <span className="text-xs text-green-600 font-extrabold bg-white px-2.5 py-0.5 rounded-full border border-green-200">{countStatus('Berhasil')} Items</span>
        </button>

        <button 
          onClick={() => setSelectedStatus(selectedStatus === 'Pending' ? 'Semua' : 'Pending')}
          className={`bg-[#D9D9D9]/50 border rounded-xl p-6 md:p-8 text-center transition-all shadow-sm flex flex-col items-center justify-center min-h-[100px] md:min-h-[120px] ${selectedStatus === 'Pending' ? 'border-yellow-500 ring-2 ring-yellow-100 bg-yellow-50/20' : 'border-gray-300 hover:border-gray-400'}`}
        >
          <span className="text-sm font-bold text-gray-900 tracking-wide mb-1">Pending</span>
          <span className="text-xs text-yellow-600 font-extrabold bg-white px-2.5 py-0.5 rounded-full border border-yellow-200">{countStatus('Pending')} Items</span>
        </button>

        <button 
          onClick={() => setSelectedStatus(selectedStatus === 'Gagal' ? 'Semua' : 'Gagal')}
          className={`bg-[#D9D9D9]/50 border rounded-xl p-6 md:p-8 text-center transition-all shadow-sm flex flex-col items-center justify-center min-h-[100px] md:min-h-[120px] ${selectedStatus === 'Gagal' ? 'border-red-500 ring-2 ring-red-100 bg-red-50/20' : 'border-gray-300 hover:border-gray-400'}`}
        >
          <span className="text-sm font-bold text-gray-900 tracking-wide mb-1">Gagal</span>
          <span className="text-xs text-red-600 font-extrabold bg-white px-2.5 py-0.5 rounded-full border border-red-200">{countStatus('Gagal')} Items</span>
        </button>
      </div>

      {/* ================= TABEL DATA UTAMA (ISI FIELD) ================= */}
      <div className="bg-[#D9D9D9]/30 border border-gray-300 rounded-2xl p-4 md:p-6 shadow-sm">
        <div className="border border-gray-300 rounded-xl overflow-hidden bg-white shadow-xs">
          {/* Pembungkus responsive scroll horizontal untuk tabel agar tidak memotong layar HP */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[750px]">
              <thead>
                <tr className="bg-gray-100 text-gray-800 font-bold border-b border-gray-300">
                  <th className="py-4 px-5">ID Pengajuan</th>
                  <th className="py-4 px-5">Nama Produk</th>
                  <th className="py-4 px-5">Perusahaan</th>
                  <th className="py-4 px-5 text-center">Status</th>
                  <th className="py-4 px-5">Tanggal Pengajuan</th>
                  <th className="py-4 px-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="font-semibold text-gray-700 divide-y divide-gray-200">
                {filteredData.length > 0 ? (
                  filteredData.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-gray-900 tracking-tight">{item.id}</td>
                      <td className="py-3.5 px-5 max-w-[220px] truncate text-gray-900">{item.produk}</td>
                      <td className="py-3.5 px-5 text-gray-500 font-medium text-[11px]">{item.perusahaan}</td>
                      <td className="py-3.5 px-5 text-center">
                        <span className={`inline-block px-4 py-1 rounded-md text-[10px] font-bold text-white ${
                          item.status === 'Berhasil' ? 'bg-[#22C55E]' :
                          item.status === 'Pending' ? 'bg-[#EAB308]' : 'bg-[#DC2626]'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-gray-500 font-medium">{item.tanggal}</td>
                      <td className="py-3.5 px-5 text-center">
                        <button 
                          onClick={() => setSelectedItem(item)}
                          className="inline-flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 text-[10px] font-bold rounded-md transition-all"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-gray-400 font-medium text-xs">
                      Tidak ada data pengajuan yang sesuai dengan kriteria filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ===================================================================
          MODAL DETAIL DATA OVERLAY - MUNCUL KETIKA TOMBOL DETAIL DIKLIK 
          (Sesuai Layout Preview Data Abu-Abu Kotak di Gambar 4 & Gambar 6)
          =================================================================== */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="bg-[#D9D9D9] border-2 border-gray-400 rounded-2xl p-5 md:p-6 max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh]">
            
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-gray-400 pb-3 mb-4">
              <div className="text-left">
                <h3 className="text-sm md:text-base font-bold text-gray-900 uppercase tracking-tight">Preview Data — {selectedItem.id}</h3>
                <span className={`inline-block mt-1 px-4 py-0.5 rounded-md text-[10px] font-bold text-white ${
                  selectedItem.status === 'Berhasil' ? 'bg-[#22C55E]' :
                  selectedItem.status === 'Pending' ? 'bg-[#EAB308]' : 'bg-[#DC2626]'
                }`}>
                  Status: {selectedItem.status}
                </span>
              </div>
              <button 
                onClick={() => setSelectedItem(null)}
                className="p-1 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Area Isi Field */}
            <div className="space-y-4 text-left">
              
              {/* Box Nama Field */}
              <div className="border border-gray-400 rounded-md p-3 md:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Nama Produk / Isian Field
                </div>
                <div className="text-gray-900 font-bold text-xs bg-gray-50 p-2.5 md:p-3 rounded border border-gray-200 break-words">
                  {selectedItem.produk}
                </div>
              </div>

              {/* Box Detail Perusahaan */}
              <div className="border border-gray-400 rounded-md p-3 md:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Nama Perusahaan Pemohon
                </div>
                <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-2.5 md:p-3 rounded border border-gray-200 break-words">
                  {selectedItem.perusahaan}
                </div>
              </div>

              {/* Box Dokumen Pelengkap */}
              <div className="border border-gray-400 rounded-md p-3 md:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] text-center border-b border-gray-200 pb-1.5 mb-3 uppercase tracking-wide">
                  List Dokumen Pelengkap <span className="text-[10px] text-gray-500 font-medium">(COA, Surat Pernyataan, etc)</span>
                </div>
                <ul className="text-xs font-bold text-gray-700 space-y-1.5 pl-6 list-decimal max-w-md mx-auto">
                  <li>COA_Shiseido_JPN_1.pdf</li>
                  <li>COA_Shiseido_JPN_2.pdf</li>
                  <li>SP_Shiseido_JPN_1.pdf</li>
                  <li>SP_Shiseido_JPN_2.pdf</li>
                </ul>
              </div>

            </div>

            {/* Footer Tutup Modal */}
            <div className="mt-6 pt-3 border-t border-gray-400 text-center">
              <button
                onClick={() => setSelectedItem(null)}
                className="w-full sm:w-auto px-8 py-2 bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs rounded-xl shadow-md uppercase tracking-wider transition-all"
              >
                Tutup Preview
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}