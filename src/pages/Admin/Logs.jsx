import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  X,
  Activity,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

export default function LogAktivitas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Semua');
  const [selectedLog, setSelectedLog] = useState(null);

  // Dummy Data Aktivitas
  const dummyLogs = [
    {
      id: 'LOG-2025-001',
      aktivitas: 'Upload Dokumen COA',
      user: 'Asror Alva',
      status: 'Berhasil',
      tanggal: '14 Okt 2025',
      waktu: '08:12 WIB',
      detail:
        'User berhasil mengunggah dokumen COA untuk produk Shiseido Lip Gloss White Cream.',
    },
    {
      id: 'LOG-2025-002',
      aktivitas: 'Verifikasi Dokumen',
      user: 'Dinda Pratiwi',
      status: 'Pending',
      tanggal: '14 Okt 2025',
      waktu: '09:45 WIB',
      detail:
        'Proses verifikasi dokumen sedang menunggu validasi admin BPOM.',
    },
    {
      id: 'LOG-2025-003',
      aktivitas: 'Submit Pengajuan',
      user: 'Kevin Hartono',
      status: 'Gagal',
      tanggal: '13 Okt 2025',
      waktu: '14:22 WIB',
      detail:
        'Pengajuan gagal karena format dokumen tidak sesuai ketentuan.',
    },
    {
      id: 'LOG-2025-004',
      aktivitas: 'Update Data Produk',
      user: 'Rizky Saputra',
      status: 'Berhasil',
      tanggal: '12 Okt 2025',
      waktu: '16:10 WIB',
      detail:
        'Data produk berhasil diperbarui oleh pengguna.',
    },
  ];

  // Filter
  const filteredLogs = dummyLogs.filter((item) => {
    const matchesSearch =
      item.aktivitas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === 'Semua' || item.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const countStatus = (status) =>
    dummyLogs.filter((item) => item.status === status).length;

  return (
    <div className="space-y-6 font-sans pb-10 max-w-7xl mx-auto antialiased px-4 sm:px-6 lg:px-8">

      {/* ================= HEADER ================= */}
      <div className="text-left">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Log Aktivitas
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Monitoring seluruh aktivitas pengguna sistem e-BPOM
        </p>
      </div>

      {/* ================= FILTER ================= */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">

        {/* Search */}
        <div className="relative w-full sm:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" />
          </span>

          <input
            type="text"
            placeholder="Cari aktivitas, user, atau ID log"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
          />
        </div>

        {/* Filter */}
        <div className="relative w-full sm:w-60">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Filter className="h-4 w-4 text-gray-400" />
          </span>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-gray-100 border border-gray-300 rounded-xl text-sm font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-black/10"
          >
            <option value="Semua">Filter Status</option>
            <option value="Berhasil">Berhasil</option>
            <option value="Pending">Pending</option>
            <option value="Gagal">Gagal</option>
          </select>
          {/* Custom Arrow Indicator agar layout select rapi */}
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500 text-xs">▼</span>
        </div>
      </div>

      {/* ================= SUMMARY CARD ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Total */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Total Aktivitas
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {dummyLogs.length}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center shrink-0">
              <Activity className="w-7 h-7 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Berhasil */}
        <button
          onClick={() =>
            setSelectedStatus(
              selectedStatus === 'Berhasil' ? 'Semua' : 'Berhasil'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedStatus === 'Berhasil'
              ? 'border-green-500 bg-green-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Berhasil
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countStatus('Berhasil')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7 text-green-600" />
            </div>
          </div>
        </button>

        {/* Pending */}
        <button
          onClick={() =>
            setSelectedStatus(
              selectedStatus === 'Pending' ? 'Semua' : 'Pending'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedStatus === 'Pending'
              ? 'border-yellow-500 bg-yellow-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Pending
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countStatus('Pending')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center shrink-0">
              <Loader2 className="w-7 h-7 text-yellow-600 animate-spin" />
            </div>
          </div>
        </button>

        {/* Gagal */}
        <button
          onClick={() =>
            setSelectedStatus(
              selectedStatus === 'Gagal' ? 'Semua' : 'Gagal'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedStatus === 'Gagal'
              ? 'border-red-500 bg-red-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Gagal
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countStatus('Gagal')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center shrink-0">
              <AlertCircle className="w-7 h-7 text-red-600" />
            </div>
          </div>
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[950px]">
            {/* HEAD */}
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr className="text-left text-gray-700">
                <th className="px-6 py-4 font-bold">ID Log</th>
                <th className="px-6 py-4 font-bold">Aktivitas</th>
                <th className="px-6 py-4 font-bold">User</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Tanggal</th>
                <th className="px-6 py-4 font-bold">Waktu</th>
                <th className="px-6 py-4 font-bold text-center">Aksi</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody className="divide-y divide-gray-100 text-left">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-all"
                  >
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {item.id}
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {item.aktivitas}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {item.user}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-lg text-xs font-bold text-white ${
                          item.status === 'Berhasil'
                            ? 'bg-[#22C55E]'
                            : item.status === 'Pending'
                            ? 'bg-[#EAB308]'
                            : 'bg-[#DC2626]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {item.tanggal}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {item.waktu}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedLog(item)}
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
                  <td
                    colSpan="7"
                    className="py-14 text-center text-gray-400 font-medium"
                  >
                    Tidak ada log aktivitas ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MODAL DETAIL ================= */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="bg-[#D9D9D9] border-2 border-gray-400 rounded-2xl p-4 sm:p-6 max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh]">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-400 pb-3 mb-4 gap-2">
              <div className="text-left">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 uppercase tracking-tight break-all">
                  Preview Aktivitas — {selectedLog.id}
                </h3>
                <span
                  className={`inline-block mt-1 px-4 py-0.5 rounded-md text-[10px] font-bold text-white ${
                    selectedLog.status === 'Berhasil'
                      ? 'bg-[#22C55E]'
                      : selectedLog.status === 'Pending'
                      ? 'bg-[#EAB308]'
                      : 'bg-[#DC2626]'
                  }`}
                >
                  Status: {selectedLog.status}
                </span>
              </div>

              <button
                onClick={() => setSelectedLog(null)}
                className="p-1 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-200 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4 text-left">

              {/* Aktivitas */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Aktivitas Sistem
                </div>
                <div className="text-gray-900 font-bold text-xs bg-gray-50 p-3 rounded border border-gray-200">
                  {selectedLog.aktivitas}
                </div>
              </div>

              {/* User */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Nama User
                </div>
                <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-3 rounded border border-gray-200">
                  {selectedLog.user}
                </div>
              </div>

              {/* Waktu */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                  <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                    Tanggal Aktivitas
                  </div>
                  <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-3 rounded border border-gray-200">
                    {selectedLog.tanggal}
                  </div>
                </div>

                <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                  <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                    Waktu Aktivitas
                  </div>
                  <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-3 rounded border border-gray-200 flex items-center gap-2">
                    <Clock3 className="w-3 h-3" />
                    {selectedLog.waktu}
                  </div>
                </div>
              </div>

              {/* Detail */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] text-center border-b border-gray-200 pb-1.5 mb-3 uppercase tracking-wide">
                  Detail Aktivitas
                </div>
                <div className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-md p-3 sm:p-4 leading-relaxed break-words">
                  {selectedLog.detail}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-3 border-t border-gray-400 text-center">
              <button
                onClick={() => setSelectedLog(null)}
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