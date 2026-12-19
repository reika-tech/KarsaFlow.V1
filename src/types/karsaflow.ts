export type PageId = 'home' | 'planning' | 'finance' | 'sheet' | 'ideas' | 'schedule';

export type TaskCategory = 'Lomba' | 'Harian' | 'Acara';
export type TaskPriority = 'Tinggi' | 'Sedang' | 'Normal';

export interface TaskItem {
  id: number;
  title: string;
  category: TaskCategory;
  priority: TaskPriority;
  date: string;
  time: string;
  done: boolean;
}

export type FinanceScope = 'Pribadi' | 'Perusahaan';
export type FinanceType = 'Pemasukan' | 'Pengeluaran';

export interface FinanceItem {
  id: number;
  scope: FinanceScope;
  type: FinanceType;
  amount: number;
  category: string;
  desc: string;
  date: string;
}

export type IdeaStage = 'Ide Mentah' | 'Riset & Konsep' | 'Eksekusi';

export interface IdeaStep {
  text: string;
  done: boolean;
}

export interface IdeaItem {
  id: number;
  title: string;
  stage: IdeaStage;
  goal: string;
  steps: IdeaStep[];
}

export type EventType = 'Lomba' | 'Meeting' | 'Acara' | 'Pribadi';

export interface ScheduleEvent {
  id: number;
  title: string;
  type: EventType;
  date: string;
  time: string;
  location: string;
}

export type SheetTabId = 'tasks' | 'finance_pribadi' | 'events';

export interface CalendarSettings {
  reminderMinutes: number;
  autoSyncTasks: boolean;
  darkMode: boolean;
}

export interface KarsaFlowState {
  tasks: TaskItem[];
  finance: FinanceItem[];
  ideas: IdeaItem[];
  events: ScheduleEvent[];
  focusLevel: number;
  settings: CalendarSettings;
}

export interface PageMeta {
  title: string;
  navLabel: string;
  mobileLabel: string;
  badge: string;
  themeClass: string;
  logoBg: string;
  badgeColor: string;
  particleRgb: string;
  walkerVariant: 'boy' | 'girl';
}

export const PAGE_META: Record<PageId, PageMeta> = {
  home: {
    title: 'Beranda',
    navLabel: 'Beranda',
    mobileLabel: 'Beranda',
    badge: 'Mode Fokus',
    themeClass: 'theme-default',
    logoBg: 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary',
    badgeColor: 'text-light-primary dark:text-dark-primary',
    particleRgb: '0, 84, 84',
    walkerVariant: 'boy',
  },
  planning: {
    title: 'Planning & Lomba',
    navLabel: 'Planning & Lomba',
    mobileLabel: 'Planning',
    badge: 'Target Aktif',
    themeClass: 'theme-planning',
    logoBg: 'bg-accent-planning text-white',
    badgeColor: 'text-accent-planning dark:text-[#FF9E80]',
    particleRgb: '184, 50, 20',
    walkerVariant: 'girl',
  },
  finance: {
    title: 'Keuangan',
    navLabel: 'Keuangan',
    mobileLabel: 'Kas',
    badge: 'Arus Kas',
    themeClass: 'theme-finance',
    logoBg: 'bg-accent-finance text-white',
    badgeColor: 'text-accent-finance dark:text-[#6EE7B7]',
    particleRgb: '4, 120, 87',
    walkerVariant: 'girl',
  },
  sheet: {
    title: 'Spreadsheet',
    navLabel: 'Spreadsheet',
    mobileLabel: 'Sheet',
    badge: 'KarsaSheet',
    themeClass: 'theme-sheet',
    logoBg: 'bg-accent-sheet text-white',
    badgeColor: 'text-accent-sheet dark:text-[#A5B4FC]',
    particleRgb: '79, 70, 229',
    walkerVariant: 'girl',
  },
  ideas: {
    title: 'Perancangan Ide',
    navLabel: 'Perancangan Ide',
    mobileLabel: 'Ide',
    badge: 'Eksplorasi',
    themeClass: 'theme-ideas',
    logoBg: 'bg-accent-ideas text-white',
    badgeColor: 'text-accent-ideas dark:text-[#D8B4FE]',
    particleRgb: '126, 34, 206',
    walkerVariant: 'girl',
  },
  schedule: {
    title: 'Jadwal',
    navLabel: 'Google Calendar',
    mobileLabel: 'Jadwal',
    badge: 'Google Calendar',
    themeClass: 'theme-schedule',
    logoBg: 'bg-accent-schedule text-white',
    badgeColor: 'text-accent-schedule dark:text-[#7DD3FC]',
    particleRgb: '3, 105, 161',
    walkerVariant: 'girl',
  },
};

export const INITIAL_STATE: KarsaFlowState = {
  focusLevel: 75,
  settings: {
    reminderMinutes: 30,
    autoSyncTasks: true,
    darkMode: false,
  },
  tasks: [
    {
      id: 1,
      title: 'Submit Proposal Lomba UI/UX Nasional',
      category: 'Lomba',
      priority: 'Tinggi',
      date: '2026-12-21',
      time: '14:00',
      done: false,
    },
    {
      id: 2,
      title: 'Review Arus Kas Bulanan Perusahaan',
      category: 'Harian',
      priority: 'Sedang',
      date: '2026-12-19',
      time: '17:00',
      done: true,
    },
    {
      id: 3,
      title: 'Finalisasi Pitch Deck Produk Digital',
      category: 'Lomba',
      priority: 'Tinggi',
      date: '2026-12-23',
      time: '09:00',
      done: false,
    },
    {
      id: 4,
      title: 'Sinkronisasi Agenda Mingguan Tim',
      category: 'Acara',
      priority: 'Normal',
      date: '2026-12-20',
      time: '10:00',
      done: false,
    },
  ],
  finance: [
    {
      id: 1,
      scope: 'Perusahaan',
      type: 'Pemasukan',
      amount: 14500000,
      category: 'Kontrak Klien',
      desc: 'Termin 1 Proyek Web',
      date: '2026-12-18',
    },
    {
      id: 2,
      scope: 'Perusahaan',
      type: 'Pengeluaran',
      amount: 2450000,
      category: 'Infrastruktur',
      desc: 'Cloud Server & Domain',
      date: '2026-12-17',
    },
    {
      id: 3,
      scope: 'Pribadi',
      type: 'Pemasukan',
      amount: 3200000,
      category: 'Honor Desain',
      desc: 'Konsultasi Produk',
      date: '2026-12-15',
    },
    {
      id: 4,
      scope: 'Pribadi',
      type: 'Pengeluaran',
      amount: 2800000,
      category: 'Operasional',
      desc: 'Kebutuhan Harian & Riset',
      date: '2026-12-14',
    },
  ],
  ideas: [
    {
      id: 1,
      title: 'Aplikasi Kasir Otomatis UMKM',
      stage: 'Riset & Konsep',
      goal: 'Mencatat stok keluar-masuk secara otomatis dengan laporan harian.',
      steps: [
        { text: 'Wawancara 5 pemilik toko', done: true },
        { text: 'Susun skema database stok', done: false },
        { text: 'Bangun prototipe mobile', done: false },
      ],
    },
    {
      id: 2,
      title: 'Sistem Penjadwalan Lomba Mahasiswa',
      stage: 'Eksekusi',
      goal: 'Menggabungkan kalender kompetisi dan pengingat tenggat berkas.',
      steps: [
        { text: 'Integrasi format ekspor .ics', done: true },
        { text: 'Uji coba notifikasi mobile', done: true },
      ],
    },
  ],
  events: [
    {
      id: 1,
      title: 'Technical Meeting Lomba UI/UX',
      type: 'Lomba',
      date: '2026-12-20',
      time: '10:00',
      location: 'Google Meet',
    },
    {
      id: 2,
      title: 'Evaluasi Kas Kuartal IV',
      type: 'Meeting',
      date: '2026-12-22',
      time: '13:30',
      location: 'Ruang Rapat B',
    },
    {
      id: 3,
      title: 'Presentasi Finalis Kompetisi',
      type: 'Acara',
      date: '2026-12-24',
      time: '09:00',
      location: 'Jakarta',
    },
    {
      id: 4,
      title: 'Tutup Buku Bulanan',
      type: 'Pribadi',
      date: '2026-12-30',
      time: '16:00',
      location: 'KarsaSheet',
    },
  ],
};
