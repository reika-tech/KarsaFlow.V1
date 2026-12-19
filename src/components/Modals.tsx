import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { Download, Moon, RotateCcw, Sun, X } from 'lucide-react';
import {
  CalendarSettings,
  EventType,
  FinanceScope,
  FinanceType,
  IdeaStage,
  ScheduleEvent,
  TaskCategory,
  TaskItem,
  TaskPriority,
} from '../types/karsaflow';
import { downloadIcsFile, getTodayIso } from '../utils/format';
import { PWAInstallButton } from './PWAInstallButton';

export type ModalKind =
  | null
  | 'task'
  | 'finance'
  | 'idea'
  | 'event'
  | 'notifications'
  | 'settings';

interface DialogShellProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

function DialogShell({ title, onClose, children }: DialogShellProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="kf-enter w-full max-w-md rounded-[24px] bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface p-5 sm:p-6 shadow-xl border border-light-outline-variant dark:border-dark-outline-variant max-h-[90vh] overflow-y-auto">
        <header className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-title font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-10 h-10 rounded-[12px] grid place-items-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-[12px] border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-3 py-2.5 font-body text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary';

interface TaskModalProps {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    category: TaskCategory;
    priority: TaskPriority;
    date: string;
    time: string;
  }) => void;
}

export function TaskModal({ onClose, onSubmit }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Lomba');
  const [priority, setPriority] = useState<TaskPriority>('Tinggi');
  const [date, setDate] = useState('2026-12-22');
  const [time, setTime] = useState('09:00');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), category, priority, date, time });
    onClose();
  };

  return (
    <DialogShell title="Tambah Planning / Target" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Judul Target / Lomba</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Final Lomba UI/UX Nasional"
            className={inputCls}
            autoFocus
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Kategori</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
              className={inputCls}
            >
              <option value="Lomba">Lomba</option>
              <option value="Harian">Tugas Harian</option>
              <option value="Acara">Acara</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Prioritas</span>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className={inputCls}
            >
              <option value="Tinggi">Tinggi</option>
              <option value="Sedang">Sedang</option>
              <option value="Normal">Normal</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Tanggal</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </label>
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Jam</span>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </label>
        </div>

        <button
          type="submit"
          className="min-h-[44px] w-full rounded-[12px] bg-accent-planning text-white font-label text-[13px] font-bold mt-1 hover:opacity-95 active:scale-[0.99] transition-all"
        >
          Simpan Target
        </button>
      </form>
    </DialogShell>
  );
}

interface FinanceModalProps {
  onClose: () => void;
  onSubmit: (data: {
    scope: FinanceScope;
    type: FinanceType;
    amount: number;
    category: string;
    desc: string;
    date: string;
  }) => void;
}

export function FinanceModal({ onClose, onSubmit }: FinanceModalProps) {
  const [scope, setScope] = useState<FinanceScope>('Pribadi');
  const [type, setType] = useState<FinanceType>('Pemasukan');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Operasional');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState(getTodayIso());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!desc.trim() || !Number.isFinite(numeric) || numeric <= 0) return;
    onSubmit({
      scope,
      type,
      amount: numeric,
      category: category.trim() || 'Umum',
      desc: desc.trim(),
      date,
    });
    onClose();
  };

  return (
    <DialogShell title="Catat Transaksi" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Entitas</span>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value as FinanceScope)}
              className={inputCls}
            >
              <option value="Pribadi">Pribadi</option>
              <option value="Perusahaan">Perusahaan</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Jenis</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as FinanceType)}
              className={inputCls}
            >
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Nominal (Rp)</span>
          <input
            type="number"
            required
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1500000"
            className={`${inputCls} font-mono text-[13px]`}
            autoFocus
          />
        </label>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Keterangan</span>
          <input
            type="text"
            required
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Pembayaran klien / Biaya server"
            className={inputCls}
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Kategori</span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Umum"
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Tanggal</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </label>
        </div>

        <button
          type="submit"
          className="min-h-[44px] w-full rounded-[12px] bg-accent-finance text-white font-label text-[13px] font-bold mt-1 hover:opacity-95 active:scale-[0.99] transition-all"
        >
          Simpan Transaksi
        </button>
      </form>
    </DialogShell>
  );
}

interface IdeaModalProps {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    stage: IdeaStage;
    goal: string;
    firstStep: string;
  }) => void;
}

export function IdeaModal({ onClose, onSubmit }: IdeaModalProps) {
  const [title, setTitle] = useState('');
  const [stage, setStage] = useState<IdeaStage>('Ide Mentah');
  const [goal, setGoal] = useState('');
  const [firstStep, setFirstStep] = useState('Susun langkah awal');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !goal.trim()) return;
    onSubmit({
      title: title.trim(),
      stage,
      goal: goal.trim(),
      firstStep: firstStep.trim() || 'Susun langkah awal',
    });
    onClose();
  };

  return (
    <DialogShell title="Rancang Ide Baru" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Nama Ide</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Sistem Kasir UMKM Otomatis"
            className={inputCls}
            autoFocus
          />
        </label>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Tahap</span>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as IdeaStage)}
            className={inputCls}
          >
            <option value="Ide Mentah">Ide Mentah</option>
            <option value="Riset & Konsep">Riset &amp; Konsep</option>
            <option value="Eksekusi">Eksekusi</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Ringkasan Tujuan</span>
          <textarea
            rows={2}
            required
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Mempercepat pencatatan stok harian"
            className={inputCls}
          />
        </label>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Langkah Pertama</span>
          <input
            type="text"
            value={firstStep}
            onChange={(e) => setFirstStep(e.target.value)}
            placeholder="Susun langkah awal"
            className={inputCls}
          />
        </label>

        <button
          type="submit"
          className="min-h-[44px] w-full rounded-[12px] bg-accent-ideas text-white font-label text-[13px] font-bold mt-1 hover:opacity-95 active:scale-[0.99] transition-all"
        >
          Simpan Ide
        </button>
      </form>
    </DialogShell>
  );
}

interface EventModalProps {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    type: EventType;
    date: string;
    time: string;
    location: string;
  }) => void;
}

export function EventModal({ onClose, onSubmit }: EventModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<EventType>('Acara');
  const [date, setDate] = useState('2026-12-21');
  const [time, setTime] = useState('10:00');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      type,
      date,
      time,
      location: location.trim() || 'Online',
    });
    onClose();
  };

  return (
    <DialogShell title="Tambah Jadwal" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Nama Acara</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Technical Meeting Kompetisi"
            className={inputCls}
            autoFocus
          />
        </label>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Jenis Agenda</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as EventType)}
            className={inputCls}
          >
            <option value="Lomba">Lomba</option>
            <option value="Meeting">Meeting</option>
            <option value="Acara">Acara</option>
            <option value="Pribadi">Pribadi</option>
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Tanggal</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </label>
          <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
            <span>Jam</span>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Lokasi / Link</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Google Meet"
            className={inputCls}
          />
        </label>

        <button
          type="submit"
          className="min-h-[44px] w-full rounded-[12px] bg-accent-schedule text-white font-label text-[13px] font-bold mt-1 hover:opacity-95 active:scale-[0.99] transition-all"
        >
          Simpan Jadwal
        </button>
      </form>
    </DialogShell>
  );
}

interface NotificationsModalProps {
  tasks: TaskItem[];
  onClose: () => void;
  onToggleTask: (id: number) => void;
}

export function NotificationsModal({
  tasks,
  onClose,
  onToggleTask,
}: NotificationsModalProps) {
  const activeTasks = tasks.filter((t) => !t.done);

  return (
    <DialogShell title="Pusat Pengingat" onClose={onClose}>
      <div className="flex flex-col gap-2.5">
        {activeTasks.length > 0 ? (
          activeTasks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onToggleTask(t.id)}
              className="w-full text-left p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between gap-3 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex flex-col min-w-0">
                <span className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                  {t.title}
                </span>
                <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ketuk untuk tandai selesai
                </span>
              </div>
              <span className="font-mono text-[12px] font-semibold text-light-primary dark:text-dark-primary shrink-0 tabular-nums">
                {t.date}
              </span>
            </button>
          ))
        ) : (
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center py-6">
            Tidak ada pengingat aktif. Semua target sudah tuntas.
          </p>
        )}
      </div>
    </DialogShell>
  );
}

interface SettingsModalProps {
  settings: CalendarSettings;
  events: ScheduleEvent[];
  onClose: () => void;
  onUpdateSettings: (patch: Partial<CalendarSettings>) => void;
  onResetDemoData: () => void;
  onNotify: (msg: string) => void;
}

export function SettingsModal({
  settings,
  events,
  onClose,
  onUpdateSettings,
  onResetDemoData,
  onNotify,
}: SettingsModalProps) {
  return (
    <DialogShell title="Pengaturan Calendar & Tema" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <div className="flex flex-col">
            <strong className="font-label text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Tampilan Gelap
            </strong>
            <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sesuaikan kenyamanan layar
            </span>
          </div>
          <button
            type="button"
            onClick={() => onUpdateSettings({ darkMode: !settings.darkMode })}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[10px] bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-bold text-light-on-surface dark:text-dark-on-surface"
          >
            {settings.darkMode ? (
              <>
                <Sun className="w-4 h-4" />
                <span>Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>Gelap</span>
              </>
            )}
          </button>
        </div>

        <label className="flex flex-col gap-1.5 font-label text-[13px] font-bold">
          <span>Pengingat Default (sebelum acara)</span>
          <select
            value={settings.reminderMinutes}
            onChange={(e) =>
              onUpdateSettings({ reminderMinutes: Number(e.target.value) })
            }
            className={inputCls}
          >
            <option value={10}>10 menit sebelumnya</option>
            <option value={30}>30 menit sebelumnya</option>
            <option value={60}>1 jam sebelumnya</option>
            <option value={1440}>1 hari sebelumnya</option>
          </select>
        </label>

        <label className="flex items-center justify-between gap-3 p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 cursor-pointer">
          <span className="font-label text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
            Sinkronkan target lomba ke kalender
          </span>
          <input
            type="checkbox"
            checked={settings.autoSyncTasks}
            onChange={(e) =>
              onUpdateSettings({ autoSyncTasks: e.target.checked })
            }
            className="w-5 h-5 accent-light-primary"
          />
        </label>

        <PWAInstallButton variant="settings" onInstalled={() => onNotify('KarsaFlow berhasil dipasang')} />

        <button
          type="button"
          onClick={() => {
            downloadIcsFile(events, 'karsaflow-jadwal.ics');
            onNotify('Kalender .ics berhasil diunduh');
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full rounded-[12px] bg-accent-schedule text-white font-label text-[13px] font-bold hover:opacity-95 active:scale-[0.99] transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Unduh Semua Jadwal (.ics)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onResetDemoData();
            onClose();
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] w-full rounded-[12px] border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[13px] font-bold hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Pulihkan Data Awal</span>
        </button>
      </div>
    </DialogShell>
  );
}
