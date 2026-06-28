import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Users, ShieldAlert, Phone, MapPin, Briefcase, Calendar, ExternalLink, BedDouble, ChevronLeft, ChevronRight } from 'lucide-react';
import { Room } from '../types';
import { formatDateIndo } from '../utils';

interface DataPenghuniViewProps {
  rooms: Room[];
  onNavigateToManage: () => void;
}

export default function DataPenghuniView({ rooms, onNavigateToManage }: DataPenghuniViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Extract all active tenants with room associations
  const activeTenants = rooms
    .filter(r => r.status === 'Terisi' && r.tenant)
    .map(r => ({
      roomNumber: r.roomNumber,
      roomType: r.type,
      roomId: r.id,
      ...r.tenant!
    }));

  // Perform filtering based on Tenant Name or Room Number
  const filteredTenants = activeTenants.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.roomNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTenants.length / itemsPerPage) || 1;
  const paginatedTenants = filteredTenants.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Statistics summaries
  const totalActiveTenants = activeTenants.length;
  
  // Find top occupations and origins for mini insights
  const occupationsMap = activeTenants.reduce((acc, t) => {
    acc[t.occupation] = (acc[t.occupation] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const topOccupation = Object.entries(occupationsMap).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

  const originsMap = activeTenants.reduce((acc, t) => {
    acc[t.origin] = (acc[t.origin] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const topOrigin = Object.entries(originsMap).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">Data Penghuni Kost</h1>
          <p className="text-slate-500 text-xs">
            Daftar lengkap seluruh penghuni aktif yang menyewa kamar kost. Data di halaman ini bersifat <span className="text-emerald-600 font-semibold">Hanya Lihat (Read-Only)</span>.
          </p>
        </div>
        
        {/* Quick Read-only warning badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-150 rounded-xl text-slate-500 text-xs font-semibold shadow-xs">
          <ShieldAlert className="w-4 h-4 text-emerald-600" />
          <span>Edit via Menu Kelola Kamar</span>
        </div>
      </div>

      {/* Mini Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-150 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">Total Penghuni Aktif</span>
            <div className="text-2xl font-extrabold text-slate-800 font-mono">{totalActiveTenants}</div>
          </div>
          <div className="p-2.5 bg-emerald-50/50 text-emerald-600 rounded-lg border border-emerald-100">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-150 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">Pekerjaan Terbanyak</span>
            <div className="text-lg font-bold text-slate-700 truncate max-w-[150px]">{topOccupation}</div>
          </div>
          <div className="p-2.5 bg-emerald-50/50 text-emerald-600 rounded-lg border border-emerald-100">
            <Briefcase className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-150 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">Kota Asal Terbanyak</span>
            <div className="text-lg font-bold text-slate-700 truncate max-w-[150px]">{topOrigin}</div>
          </div>
          <div className="p-2.5 bg-emerald-50/50 text-emerald-600 rounded-lg border border-emerald-100">
            <MapPin className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Control Search Bar */}
      <div className="bg-white border border-slate-150 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4 shadow-sm">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            id="tenant-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari penghuni berdasarkan Nama Penghuni atau Nomor Kamar secara real-time..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl text-slate-800 placeholder-slate-400 text-xs outline-none transition-all duration-200"
          />
        </div>
      </div>

      {/* Data Table Container */}
      <div className="bg-white border border-slate-150 rounded-2xl shadow-sm overflow-hidden">
        {filteredTenants.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="p-3 bg-slate-50 text-slate-400 rounded-full w-max mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-slate-550 text-slate-500 text-sm">Tidak ditemukan data penghuni aktif.</p>
            {activeTenants.length === 0 && (
              <button
                id="empty-tenant-manage-btn"
                onClick={onNavigateToManage}
                className="mt-2 text-xs text-emerald-600 hover:underline flex items-center gap-1 mx-auto cursor-pointer font-semibold"
              >
                Isi Kamar Kost Baru <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Kamar</th>
                    <th className="px-6 py-4">Nama Penghuni</th>
                    <th className="px-6 py-4">Nomor Telepon</th>
                    <th className="px-6 py-4">Asal Kota</th>
                    <th className="px-6 py-4">Pekerjaan</th>
                    <th className="px-6 py-4">Tanggal Masuk</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                  {paginatedTenants.map((tenant) => (
                    <tr 
                      id={`tenant-row-${tenant.roomNumber}`}
                      key={tenant.roomId}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      {/* Room Info */}
                      <td className="px-6 py-4 font-mono font-bold">
                        <div className="flex items-center gap-1.5">
                          <span className="bg-slate-100 px-2 py-1 rounded text-slate-700 text-xs border border-slate-200">
                            {tenant.roomNumber}
                          </span>
                          <span className="text-[10px] text-slate-400">{tenant.roomType}</span>
                        </div>
                      </td>

                      {/* Tenant Name */}
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-850 text-sm">{tenant.name}</span>
                      </td>

                      {/* Phone number */}
                      <td className="px-6 py-4 font-mono text-slate-600">
                        <div className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{tenant.phone}</span>
                        </div>
                      </td>

                      {/* Origin */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{tenant.origin}</span>
                        </div>
                      </td>

                      {/* Occupation */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                          <span>{tenant.occupation}</span>
                        </div>
                      </td>

                      {/* CheckIn Date */}
                      <td className="px-6 py-4 font-mono">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formatDateIndo(tenant.checkInDate)}</span>
                        </div>
                      </td>

                      {/* Actions link to edit room */}
                      <td className="px-6 py-4 text-right">
                        <button
                          id={`go-to-edit-${tenant.roomNumber}`}
                          onClick={onNavigateToManage}
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 hover:text-emerald-950 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer border border-emerald-100"
                          title="Edit data di Kelola Kamar"
                        >
                          <BedDouble className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-semibold">Kelola</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/30 border-t border-slate-100 p-4">
                <div className="text-xs text-slate-500">
                  Menampilkan <span className="font-bold text-slate-800">{((currentPage - 1) * itemsPerPage) + 1}</span> - <span className="font-bold text-slate-800">{Math.min(currentPage * itemsPerPage, filteredTenants.length)}</span> dari <span className="font-bold text-emerald-600">{filteredTenants.length}</span> penghuni aktif
                </div>
                <div className="flex items-center gap-2">
                  <button
                    id="prev-tenant-page-btn"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all duration-150 border border-slate-200 cursor-pointer disabled:cursor-not-allowed shadow-xs"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Sebelumnya
                  </button>
                  <div className="text-xs font-mono font-bold text-slate-700 px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg">
                    {currentPage} / {totalPages}
                  </div>
                  <button
                    id="next-tenant-page-btn"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-white text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all duration-150 border border-slate-200 cursor-pointer disabled:cursor-not-allowed shadow-xs"
                  >
                    Berikutnya
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
