import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  X,
  User,
  Shield,
  UserCog,
  Users,
} from 'lucide-react';

export default function ManajemenUser() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('Semua');
  const [selectedUser, setSelectedUser] = useState(null);

  // Dummy Data User
  const dummyUsers = [
    {
      id: 'USR-001',
      nama: 'Asror Alva',
      email: 'asror@gmail.com',
      role: 'Super Admin',
      status: 'Aktif',
      tanggal: '14 Okt 2025',
    },
    {
      id: 'USR-002',
      nama: 'Dinda Pratiwi',
      email: 'dinda@gmail.com',
      role: 'Admin',
      status: 'Aktif',
      tanggal: '12 Okt 2025',
    },
    {
      id: 'USR-003',
      nama: 'Rizky Saputra',
      email: 'rizky@gmail.com',
      role: 'Importir/User',
      status: 'Nonaktif',
      tanggal: '10 Okt 2025',
    },
    {
      id: 'USR-004',
      nama: 'Kevin Hartono',
      email: 'kevin@gmail.com',
      role: 'Importir/User',
      status: 'Aktif',
      tanggal: '08 Okt 2025',
    },
  ];

  // Filter Data
  const filteredUsers = dummyUsers.filter((item) => {
    const matchesSearch =
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole =
      selectedRole === 'Semua' || item.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  // Count Role
  const countRole = (role) =>
    dummyUsers.filter((item) => item.role === role).length;

  return (
    <div className="space-y-6 font-sans pb-10 max-w-7xl mx-auto antialiased px-4 sm:px-6 lg:px-8">

      {/* ================= HEADER ================= */}
      <div className="text-left">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Manajemen User
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Kelola pengguna sistem e-BPOM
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
            placeholder="Cari nama user, email, atau ID"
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
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-gray-100 border border-gray-300 rounded-xl text-sm font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-black/10"
          >
            <option value="Semua">Filter Role</option>
            <option value="Super Admin">Super Admin</option>
            <option value="Admin">Admin</option>
            <option value="Importir/User">Importir/User</option>
          </select>
          {/* Custom Arrow Indicator agar layout select rapi */}
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500 text-xs">▼</span>
        </div>
      </div>

      {/* ================= SUMMARY CARD ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Total User */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Total User
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {dummyUsers.length}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center shrink-0">
              <Users className="w-7 h-7 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Importir */}
        <button
          onClick={() =>
            setSelectedRole(
              selectedRole === 'Importir/User' ? 'Semua' : 'Importir/User'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedRole === 'Importir/User'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Importir/User
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countRole('Importir/User')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-blue-600" />
            </div>
          </div>
        </button>

        {/* Admin */}
        <button
          onClick={() =>
            setSelectedRole(
              selectedRole === 'Admin' ? 'Semua' : 'Admin'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedRole === 'Admin'
              ? 'border-yellow-500 bg-yellow-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Admin
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countRole('Admin')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center shrink-0">
              <UserCog className="w-7 h-7 text-yellow-600" />
            </div>
          </div>
        </button>

        {/* Super Admin */}
        <button
          onClick={() =>
            setSelectedRole(
              selectedRole === 'Super Admin' ? 'Semua' : 'Super Admin'
            )
          }
          className={`border rounded-2xl p-6 shadow-sm transition-all text-left ${
            selectedRole === 'Super Admin'
              ? 'border-red-500 bg-red-50'
              : 'border-gray-200 bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Super Admin
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">
                {countRole('Super Admin')}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center shrink-0">
              <Shield className="w-7 h-7 text-red-600" />
            </div>
          </div>
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            {/* TABLE HEAD */}
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr className="text-left text-gray-700">
                <th className="px-6 py-4 font-bold">ID User</th>
                <th className="px-6 py-4 font-bold">Nama</th>
                <th className="px-6 py-4 font-bold">Email</th>
                <th className="px-6 py-4 font-bold">Role</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Tanggal Dibuat</th>
                <th className="px-6 py-4 font-bold text-center">Aksi</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody className="divide-y divide-gray-100 text-left">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-all"
                  >
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {item.id}
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {item.nama}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {item.email}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${
                          item.role === 'Super Admin'
                            ? 'bg-red-100 text-red-700'
                            : item.role === 'Admin'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {item.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${
                          item.status === 'Aktif'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {item.tanggal}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedUser(item)}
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
                    Tidak ada data user ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MODAL DETAIL ================= */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="bg-[#D9D9D9] border-2 border-gray-400 rounded-2xl p-4 sm:p-6 max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh]">

            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-gray-400 pb-3 mb-4 gap-2">
              <div className="text-left">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 uppercase tracking-tight break-all">
                  Preview User — {selectedUser.id}
                </h3>
                <span
                  className={`inline-block mt-1 px-4 py-0.5 rounded-md text-[10px] font-bold text-white ${
                    selectedUser.status === 'Aktif'
                      ? 'bg-[#22C55E]'
                      : 'bg-gray-500'
                  }`}
                >
                  Status: {selectedUser.status}
                </span>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="p-1 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-200 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Area Isi */}
            <div className="space-y-4 text-left">

              {/* Nama */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Nama Lengkap User
                </div>
                <div className="text-gray-900 font-bold text-xs bg-gray-50 p-3 rounded border border-gray-200">
                  {selectedUser.nama}
                </div>
              </div>

              {/* Email */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                  Email Pengguna
                </div>
                <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-3 rounded border border-gray-200 break-all">
                  {selectedUser.email}
                </div>
              </div>

              {/* Role & Tanggal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Role */}
                <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                  <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                    Role Akses
                  </div>
                  <div className="bg-gray-50 p-3 rounded border border-gray-200">
                    <span
                      className={`inline-block px-4 py-1 rounded-md text-[10px] font-bold ${
                        selectedUser.role === 'Super Admin'
                          ? 'bg-red-100 text-red-700'
                          : selectedUser.role === 'Admin'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {selectedUser.role}
                    </span>
                  </div>
                </div>

                {/* Tanggal */}
                <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                  <div className="font-bold text-gray-800 text-[11px] border-b border-gray-200 pb-1.5 mb-2 uppercase tracking-wider">
                    Tanggal Dibuat
                  </div>
                  <div className="text-gray-900 font-semibold text-xs bg-gray-50 p-3 rounded border border-gray-200">
                    {selectedUser.tanggal}
                  </div>
                </div>
              </div>

              {/* Hak Akses */}
              <div className="border border-gray-400 rounded-md p-3 sm:p-4 bg-white/80">
                <div className="font-bold text-gray-800 text-[11px] text-center border-b border-gray-200 pb-1.5 mb-3 uppercase tracking-wide">
                  Hak Akses Sistem
                </div>

                <ul className="text-xs font-bold text-gray-700 space-y-1.5 pl-5 list-disc leading-relaxed">
                  <li>Akses Dashboard Sistem</li>
                  <li>Kelola Pengajuan Dokumen</li>
                  <li>Monitoring Aktivitas Pengguna</li>

                  {selectedUser.role === 'Super Admin' && (
                    <>
                      <li>Kelola Seluruh User & Role</li>
                      <li>Akses Audit Log Sistem</li>
                    </>
                  )}

                  {selectedUser.role === 'Admin' && (
                    <li>Kelola User Importir</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-3 border-t border-gray-400 text-center">
              <button
                onClick={() => setSelectedUser(null)}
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