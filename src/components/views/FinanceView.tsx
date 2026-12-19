import { useState } from 'react';
import { Plus, Table2, Trash2, Wallet } from 'lucide-react';
import { FinanceItem, FinanceScope, PageId } from '../../types/karsaflow';
import { formatRupiah } from '../../utils/format';

interface FinanceViewProps {
  finance: FinanceItem[];
  onDeleteFinance: (id: number) => void;
  onOpenAddModal: () => void;
  onNavigate: (page: PageId) => void;
}

type ScopeFilter = 'Semua' | FinanceScope;

const SCOPES: { value: ScopeFilter; label: string }[] = [
  { value: 'Semua', label: 'Semua Entitas' },
  { value: 'Pribadi', label: 'Pribadi' },
  { value: 'Perusahaan', label: 'Perusahaan' },
];

export function FinanceView({
  finance,
  onDeleteFinance,
  onOpenAddModal,
  onNavigate,
}: FinanceViewProps) {
  const [scope, setScope] = useState<ScopeFilter>('Semua');

  const filtered =
    scope === 'Semua' ? finance : finance.filter((f) => f.scope === scope);
  const totalIn = filtered
    .filter((f) => f.type === 'Pemasukan')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalOut = filtered
    .filter((f) => f.type === 'Pengeluaran')
    .reduce((sum, f) => sum + f.amount, 0);
  const net = totalIn - totalOut;
  const combined = totalIn + totalOut || 1;
  const inPct = totalIn + totalOut === 0 ? 50 : Math.round((totalIn / combined) * 100);
  const outPct = totalIn + totalOut === 0 ? 50 : 100 - inPct;

  return (
    <section
      className="kf-enter flex flex-col gap-4 sm:gap-5"
      aria-label="Keuangan"
    >
      {/* Banner */}
      <div className="banner-finance rounded-[20px] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <Wallet className="w-6 h-6 kf-icon-float shrink-0" strokeWidth={2} />
            <h1 className="font-headline font-bold text-[22px] leading-[28px]">
              Keuangan Pribadi &amp; Perusahaan
            </h1>
          </div>
          <p className="font-body text-[14px] leading-5 text-white/95">
            Pantau arus kas terpisah antara dompet pribadi dan kas usaha.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAddModal}
          className="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white text-light-on-surface font-label text-[13px] font-bold shadow-sm hover:bg-white/95 active:scale-95 transition-all self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.4} />
          <span>Catat Transaksi</span>
        </button>
      </div>

      {/* Scope Filters */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {SCOPES.map((s) => {
          const active = scope === s.value;
          return (
            <button
              key={s.value}
              type="button"
              onClick={() => setScope(s.value)}
              className={`min-h-[40px] px-4 py-2 rounded-full font-label text-[13px] font-bold whitespace-nowrap transition-all duration-150 active:scale-95 shrink-0 ${
                active
                  ? 'bg-accent-finance text-white'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-accent-finance/60'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-row sm:flex-col items-center sm:items-start justify-between gap-1">
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Pemasukan
          </span>
          <strong className="font-headline font-bold text-[18px] text-success dark:text-[#6EE7B7] tabular-nums">
            {formatRupiah(totalIn)}
          </strong>
        </article>

        <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-row sm:flex-col items-center sm:items-start justify-between gap-1">
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Pengeluaran
          </span>
          <strong className="font-headline font-bold text-[18px] text-light-error dark:text-dark-error tabular-nums">
            {formatRupiah(totalOut)}
          </strong>
        </article>

        <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-row sm:flex-col items-center sm:items-start justify-between gap-1">
          <span className="font-label text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Saldo Bersih
          </span>
          <strong className="font-headline font-bold text-[18px] text-accent-sheet dark:text-[#A5B4FC] tabular-nums">
            {formatRupiah(net)}
          </strong>
        </article>
      </div>

      {/* Ratio Bar */}
      <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
            Rasio Arus Kas
          </span>
          <strong
            className={`font-label text-[13px] font-bold ${
              net >= 0
                ? 'text-success dark:text-[#6EE7B7]'
                : 'text-light-error dark:text-dark-error'
            }`}
          >
            {net >= 0 ? 'Surplus' : 'Defisit'} · {inPct}% masuk / {outPct}% keluar
          </strong>
        </div>
        <div className="flex h-3 rounded-full overflow-hidden bg-light-surface-container-high dark:bg-dark-surface-container-high">
          <div
            className="bg-success transition-all duration-300"
            style={{ width: `${inPct}%` }}
          />
          <div
            className="bg-light-error transition-all duration-300"
            style={{ width: `${outPct}%` }}
          />
        </div>
      </article>

      {/* Transaction History */}
      <article className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-3">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-title font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface">
            Riwayat Transaksi
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('sheet')}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-[8px] bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-bold hover:opacity-85 active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <Table2 className="w-4 h-4" strokeWidth={2} />
            <span>Edit di Sheet</span>
          </button>
        </header>

        <div className="flex flex-col gap-2">
          {filtered.length > 0 ? (
            filtered.map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between gap-3 p-3 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
              >
                <div className="flex flex-col min-w-0">
                  <strong className="font-body text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    {f.desc}
                  </strong>
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {f.scope} · {f.category} · {f.date}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <strong
                    className={`font-mono text-[13px] font-semibold tabular-nums ${
                      f.type === 'Pemasukan'
                        ? 'text-success dark:text-[#6EE7B7]'
                        : 'text-light-error dark:text-dark-error'
                    }`}
                  >
                    {f.type === 'Pemasukan' ? '+' : '-'}
                    {formatRupiah(f.amount)}
                  </strong>
                  <button
                    type="button"
                    onClick={() => onDeleteFinance(f.id)}
                    aria-label={`Hapus transaksi ${f.desc}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error hover:bg-light-error-container/50 dark:hover:bg-dark-error-container/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant py-6 text-center">
              Belum ada transaksi pada entitas ini.
            </p>
          )}
        </div>
      </article>
    </section>
  );
}
