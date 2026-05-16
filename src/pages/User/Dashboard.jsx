import React from 'react';

export default function Dashboard() {
  // Angka simulasi tinggi grafik batang (Maksimal nilai 20 sesuai sumbu Y mockup)
  const chartBars = [
    10, 11, 15, 18, 12, 16, 18, 19, 11, 16, 
    18, 10, 18, 15, 11, 12, 19, 19, 18, 16, 
    14, 17, 18, 19, 11, 10, 13, 18, 12, 18
  ];

  // Data baris tabel Aktivitas Terbaru sesuai mockup figma
  const activities = [
    { id: 1, name: 'Ahmad Sutanto', action: 'Mengajukan dokumen impor kosmetik', time: '22/10/2025 -10.57', status: 'Gagal', color: 'bg-[#E51A1A] text-white' },
    { id: 2, name: 'Ahmad Sutanto', action: 'Mengajukan dokumen impor kosmetik', time: '22/10/2025 -10.57', status: 'Pending', color: 'bg-[#D6E233] text-gray-800' },
    { id: 3, name: 'Ahmad Sutanto', action: 'Mengajukan dokumen impor kosmetik', time: '22/10/2025 -10.57', status: 'Pending', color: 'bg-[#D6E233] text-gray-800' },
    { id: 4, name: 'Ahmad Sutanto', action: 'Mengajukan dokumen impor kosmetik', time: '22/10/2025 -10.57', status: 'Berhasil', color: 'bg-[#29F379] text-gray-800' },
    { id: 5, name: 'Ahmad Sutanto', action: 'Mengajukan dokumen impor kosmetik', time: '22/10/2025 -10.57', status: 'Berhasil', color: 'bg-[#29F379] text-gray-800' },
  ];

  return (
    <div className="space-y-6 font-sans pb-8 px-1 sm:px-0">
      
      {/* ================= CARD 1: GRAFIK PENGAJUAN ================= */}
      <div className="bg-[#D9D9D9]/50 border border-gray-200 rounded-2xl p-4 md:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          {/* Judul: Trik transform dibatasi hanya aktif di layar lebar desktop agar di HP teks tetap presisi di tengah */}
          <h3 className="text-sm md:text-base font-bold text-gray-900 text-center sm:mx-auto sm:transform sm:translate-x-12">
            Pengajuan Surat Keterangan Import
          </h3>
          <button className="w-full sm:w-auto px-4 py-2 bg-white border border-gray-300 rounded-xl text-[11px] font-bold text-gray-600 shadow-sm hover:bg-gray-50 transition-colors shrink-0">
            Month & Years
          </button>
        </div>

        {/* Wadah Grafik Utama - Diberi scrolling horizontal otomatis khusus jika dibuka di layar HP super kecil */}
        <div className="overflow-x-auto pb-2 scrollbar-thin">
          <div className="max-w-3xl mx-auto flex items-end min-w-[500px] pt-4">
            
            {/* Label Sumbu Y (Angka 0 sampai 20) */}
            <div className="flex flex-col justify-between h-44 text-[10px] text-gray-500 font-semibold pr-3 pb-4 shrink-0">
              <span>20</span>
              <span>15</span>
              <span>10</span>
              <span>5</span>
              <span>0</span>
            </div>

            {/* Area Garis Sumbu & Batang Grafik */}
            <div className="flex-1">
              <div className="h-44 flex items-end justify-between px-4 pb-0.5 border-b border-l border-gray-400 relative">
                {chartBars.map((heightValue, index) => (
                  <div 
                    key={index} 
                    style={{ height: `${(heightValue / 20) * 100}%` }} 
                    className="w-[2.2%] bg-[#9E2B7A] rounded-t-sm transition-all hover:opacity-80"
                    title={`Hari ke-${index + 1}: ${heightValue} Pengajuan`}
                  />
                ))}
              </div>
              
              {/* Label Sumbu X (Tanggal/Hari tiruan sesuai mockup) */}
              <div className="flex justify-between px-4 text-[10px] text-gray-500 font-semibold mt-1.5 pl-5">
                <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>
                <span>11</span><span>13</span><span>15</span><span>17</span><span>19</span><span>21</span><span>23</span><span>25</span><span>27</span><span>29</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================= CARD 2: PROGRESS BAR STATUS ================= */}
      <div className="bg-[#D9D9D9]/50 border border-gray-200 rounded-2xl p-4 md:p-6 shadow-sm">
        <h3 className="text-sm md:text-base font-bold text-gray-900 text-center mb-6 px-2">
          Status Pengajuan Surat Keterangan Import
        </h3>
        
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Sisi Kiri: Tiga Bar Horizontal Standar */}
          <div className="md:col-span-8 space-y-3.5">
            {/* Bar Berhasil */}
            <div className="w-full h-6 bg-[#D9D9D9] border border-gray-400 overflow-hidden shadow-inner">
              <div className="w-[60%] h-full bg-[#29F379]" />
            </div>
            {/* Bar Pending */}
            <div className="w-full h-6 bg-[#D9D9D9] border border-gray-400 overflow-hidden shadow-inner">
              <div className="w-[43%] h-full bg-[#D6E233]" />
            </div>
            {/* Bar Gagal */}
            <div className="w-full h-6 bg-[#D9D9D9] border border-gray-400 overflow-hidden shadow-inner">
              <div className="w-[28%] h-full bg-[#E51A1A]" />
            </div>
          </div>

          {/* Sisi Kanan: Legend / Keterangan Warna Status */}
          <div className="md:col-span-4 grid grid-cols-3 md:flex md:flex-col gap-2 md:space-y-4 pl-0 md:pl-10">
            <div className="flex items-center space-x-2 md:space-x-3 text-[10px] md:text-xs font-bold text-gray-800">
              <div className="w-4 h-4 md:w-5 md:h-5 bg-[#29F379] border border-gray-300 rounded-sm shadow-sm shrink-0" />
              <span className="truncate">Sukses</span>
            </div>
            <div className="flex items-center space-x-2 md:space-x-3 text-[10px] md:text-xs font-bold text-gray-800">
              <div className="w-4 h-4 md:w-5 md:h-5 bg-[#D6E233] border border-gray-300 rounded-sm shadow-sm shrink-0" />
              <span className="truncate">Pending</span>
            </div>
            <div className="flex items-center space-x-2 md:space-x-3 text-[10px] md:text-xs font-bold text-gray-800">
              <div className="w-4 h-4 md:w-5 md:h-5 bg-[#E51A1A] border border-gray-300 rounded-sm shadow-sm shrink-0" />
              <span className="truncate">Gagal</span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CARD 3: TABEL AKTIVITAS TERBARU ================= */}
      <div className="bg-[#D9D9D9]/50 border border-gray-200 rounded-2xl p-4 md:p-6 shadow-sm">
        <h3 className="text-sm md:text-base font-bold text-gray-900 text-center mb-6">
          Aktivitas Terbaru
        </h3>
        
        {/* Kontainer Tabel dengan pembungkus responsive scroll horizontal */}
        <div className="bg-white border border-gray-400 rounded-xl overflow-hidden max-w-4xl mx-auto shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#D9D9D9] text-xs md:text-sm font-bold text-gray-900 border-b border-gray-400">
                  <th className="py-3.5 px-4 md:px-6 w-1/4">Nama</th>
                  <th className="py-3.5 px-4 md:px-6 w-2/5">Aktivitas</th>
                  <th className="py-3.5 px-4 md:px-6 w-1/4">Waktu</th>
                  <th className="py-3.5 px-4 md:px-6 text-center w-24">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-[11px] md:text-xs text-gray-800 font-medium">
                {activities.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4 md:px-6 text-gray-900 font-bold sm:font-medium">{row.name}</td>
                    <td className="py-3.5 px-4 md:px-6 text-gray-600 leading-relaxed">{row.action}</td>
                    <td className="py-3.5 px-4 md:px-6 text-gray-500 font-mono tracking-tight">{row.time}</td>
                    <td className="py-3.5 px-4 md:px-6 text-center">
                      <span className={`inline-block w-20 md:w-24 py-1 md:py-1.5 rounded-xl text-[10px] md:text-[11px] font-bold text-center tracking-wide shadow-sm ${row.color}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}