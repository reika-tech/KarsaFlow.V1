import { useState } from 'react';
import { Download, Plus, Search, Table2, Trash2 } from 'lucide-react';
import {
  FinanceItem,
  ScheduleEvent,
  SheetTabId,
  TaskItem,
} from '../../types/karsaflow';
import { downloadCsv } from '../../utils/format';

interface SheetViewProps {
  tasks: TaskItem[];
  finance: FinanceItem[];
  events: ScheduleEvent[];
  onUpdateTask: (id: number, patch: Partial<TaskItem>) => void;
  onUpdateFinance: (id: number, patch: Partial<FinanceItem>) => void;
  onUpdateEvent: (id: number, patch: Partial<ScheduleEvent>) => void;
  onAddSheetRow: (tab: SheetTabId) => void;
  onDeleteTask: (id: number) => void;
  onDeleteFinance: (id: number) => void;
  onDeleteEvent: (id: number) => void;
  onNotify: (msg: string) => void;
}

const SHEET_TABS: { id: SheetTabId; label: string }[] = [
  { id: 'tasks', label: 'Lomba & Planning' },
  { id: 'finance_pribadi', label: 'Kas Pribadi' },
  { id: 'events', label: 'Jadwal & Acara' },
];

export function SheetView({
  tasks,
  finance,
  events,
  onUpdateTask,
  onUpdateFinance,
  onUpdateEvent,
  onAddSheetRow,
  onDeleteTask,
  onDeleteFinance,
  onDeleteEvent,
  onNotify,
}: SheetViewProps) {
  const [activeTab, setActiveTab] = useState<SheetTabId>('tasks');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.date.includes(q)
  );
  const filteredFinance = finance.filter(
    (f) =>
      f.scope === 'Pribadi' &&
      (f.desc.toLowerCase().includes(q) ||
        f.type.toLowerCase().includes(q) ||
        f.date.includes(q))
  );
  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.type.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.date.includes(q)
  );

  const rowCount =
    activeTab === 'tasks'
      ? filteredTasks.length
      : activeTab === 'finance_pribadi'
      ? filteredFinance.length
      : filteredEvents.length;

  const handleExportCsv = () => {
    if (activeTab === 'tasks') {
      downloadCsv(
        ['Judul', 'Kategori', 'Tenggat', 'Status'],
        filteredTasks.map((t) => [t.title, t.category, t.date, t.done ? 'Selesai' : 'Aktif']),
        'karsasheet-planning.csv'
      );
    } else if (activeTab === 'finance_pribadi') {
      downloadCsv(
        ['Keterangan', 'Jenis', 'Nominal', 'Tanggal'],
        filteredFinance.map((f) => [f.desc, f.type, f.amount, f.date]),
        'karsasheet-kas-pribadi.csv'
      );
    } else {
      downloadCsv(
        ['Acara', 'Jenis', 'Tanggal', 'Lokasi'],
        filteredEvents.map((e) => [e.title, e.type, e.date, e.location]),
        'karsasheet-jadwal.csv'
      );
    }
    onNotify('File CSV berhasil diunduh');
  };

  return (
    <section
      className="kf-enter flex flex-col gap-4 sm:gap-5"
      aria-label="Spreadsheet"
    >
      {/* Banner */}
      <div className="banner-sheet rounded-[20px] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <Table2 className="w-6 h-6 kf-icon-float shrink-0" strokeWidth={2} />
            <h1 className="font-headline font-bold text-[22px] leading-[28px]">
              KarsaSheet — Tabel Data
            </h1>
          </div>
          <p className="font-body text-[14px] leading-5 text-white/95">
            Edit sel langsung dan sinkronkan otomatis ke modul terkait.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAddSheetRow(activeTab)}
          className="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white text-light-on-surface font-label text-[13px] font-bold shadow-sm hover:bg-white/95 active:scale-95 transition-all self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.4} />
          <span>Tambah Baris</span>
        </button>
      </div>

      {/* Sheet Tab Controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SHEET_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-full font-label text-[13px] font-bold whitespace-nowrap transition-all duration-150 active:scale-95 shrink-0 ${
                  active
                    ? 'bg-accent-sheet text-white'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-accent-sheet/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[10px] bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-bold hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" strokeWidth={2} />
          <span>Ekspor CSV</span>
        </button>
      </div>

      {/* Editable Data Table */}
      <div className="rounded-[16px] bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 border border-light-outline-variant dark:border-dark-outline-variant shadow-sm overflow-hidden flex flex-col">
        <div className="p-3 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2">
          <Search
            className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
            strokeWidth={2}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari data di sheet..."
            aria-label="Cari data di sheet"
            className="w-full border-0 bg-transparent p-1 font-body text-[14px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none"
          />
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-bold">
              {activeTab === 'tasks' && (
                <tr>
                  <th className="p-3 w-10">#</th>
                  <th className="p-3">Judul</th>
                  <th className="p-3 w-32">Kategori</th>
                  <th className="p-3 w-36">Tenggat</th>
                  <th className="p-3 w-28">Status</th>
                  <th className="p-3 w-12 text-right" aria-label="Aksi" />
                </tr>
              )}
              {activeTab === 'finance_pribadi' && (
                <tr>
                  <th className="p-3 w-10">#</th>
                  <th className="p-3">Keterangan</th>
                  <th className="p-3 w-36">Jenis</th>
                  <th className="p-3 w-40 text-right">Nominal (Rp)</th>
                  <th className="p-3 w-36">Tanggal</th>
                  <th className="p-3 w-12 text-right" aria-label="Aksi" />
                </tr>
              )}
              {activeTab === 'events' && (
                <tr>
                  <th className="p-3 w-10">#</th>
                  <th className="p-3">Acara</th>
                  <th className="p-3 w-32">Jenis</th>
                  <th className="p-3 w-36">Tanggal</th>
                  <th className="p-3 w-40">Lokasi</th>
                  <th className="p-3 w-12 text-right" aria-label="Aksi" />
                </tr>
              )}
            </thead>
            <tbody className="font-body text-[14px] divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60">
              {activeTab === 'tasks' &&
                filteredTasks.map((t, idx) => (
                  <tr
                    key={t.id}
                    className="hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container/60 transition-colors"
                  >
                    <td className="p-3 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={t.title}
                        onChange={(e) => onUpdateTask(t.id, { title: e.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <select
                        value={t.category}
                        onChange={(e) =>
                          onUpdateTask(t.id, {
                            category: e.target.value as TaskItem['category'],
                          })
                        }
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      >
                        <option value="Lomba">Lomba</option>
                        <option value="Harian">Harian</option>
                        <option value="Acara">Acara</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input
                        type="date"
                        value={t.date}
                        onChange={(e) => onUpdateTask(t.id, { date: e.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] font-mono text-[12px] tabular-nums text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <button
                        type="button"
                        onClick={() => onUpdateTask(t.id, { done: !t.done })}
                        className={`font-label text-[12px] font-bold px-2.5 py-1 rounded-[6px] transition-colors ${
                          t.done
                            ? 'text-success dark:text-[#6EE7B7] bg-success/10'
                            : 'text-accent-sheet dark:text-[#A5B4FC] bg-accent-sheet/10'
                        }`}
                      >
                        {t.done ? 'Selesai' : 'Aktif'}
                      </button>
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteTask(t.id)}
                        aria-label={`Hapus ${t.title}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </td>
                  </tr>
                ))}

              {activeTab === 'finance_pribadi' &&
                filteredFinance.map((f, idx) => (
                  <tr
                    key={f.id}
                    className="hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container/60 transition-colors"
                  >
                    <td className="p-3 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={f.desc}
                        onChange={(e) => onUpdateFinance(f.id, { desc: e.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <select
                        value={f.type}
                        onChange={(e) =>
                          onUpdateFinance(f.id, {
                            type: e.target.value as FinanceItem['type'],
                          })
                        }
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      >
                        <option value="Pemasukan">Pemasukan</option>
                        <option value="Pengeluaran">Pengeluaran</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        min={0}
                        value={f.amount}
                        onChange={(e) =>
                          onUpdateFinance(f.id, {
                            amount: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full text-right bg-transparent px-2 py-1 rounded-[6px] font-mono text-[12px] tabular-nums text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="date"
                        value={f.date}
                        onChange={(e) => onUpdateFinance(f.id, { date: e.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] font-mono text-[12px] tabular-nums text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteFinance(f.id)}
                        aria-label={`Hapus ${f.desc}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </td>
                  </tr>
                ))}

              {activeTab === 'events' &&
                filteredEvents.map((e, idx) => (
                  <tr
                    key={e.id}
                    className="hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container/60 transition-colors"
                  >
                    <td className="p-3 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={e.title}
                        onChange={(ev) => onUpdateEvent(e.id, { title: ev.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <select
                        value={e.type}
                        onChange={(ev) =>
                          onUpdateEvent(e.id, {
                            type: ev.target.value as ScheduleEvent['type'],
                          })
                        }
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      >
                        <option value="Lomba">Lomba</option>
                        <option value="Meeting">Meeting</option>
                        <option value="Acara">Acara</option>
                        <option value="Pribadi">Pribadi</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input
                        type="date"
                        value={e.date}
                        onChange={(ev) => onUpdateEvent(e.id, { date: ev.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] font-mono text-[12px] tabular-nums text-light-on-surface dark:text-dark-on-surface focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={e.location}
                        onChange={(ev) => onUpdateEvent(e.id, { location: ev.target.value })}
                        className="w-full bg-transparent px-2 py-1 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant focus:bg-light-surface-container-low dark:focus:bg-dark-surface-container focus:outline-1 focus:outline-accent-sheet"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteEvent(e.id)}
                        aria-label={`Hapus ${e.title}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </td>
                  </tr>
                ))}

              {rowCount === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="p-6 text-center font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    Tidak ada baris yang cocok dengan pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 bg-light-surface-container-low dark:bg-dark-surface-container border-t border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-between gap-2">
          <span className="tabular-nums">Total baris: {rowCount}</span>
          <span>Tersimpan otomatis</span>
        </div>
      </div>
    </section>
  );
}
