import { useState } from 'react';
import { CheckSquare, Lightbulb, Plus, Square, Trash2 } from 'lucide-react';
import { IdeaItem, IdeaStage } from '../../types/karsaflow';

interface IdeasViewProps {
  ideas: IdeaItem[];
  onToggleStep: (ideaId: number, stepIndex: number) => void;
  onAddStep: (ideaId: number, text: string) => void;
  onUpdateStage: (ideaId: number, stage: IdeaStage) => void;
  onDeleteIdea: (ideaId: number) => void;
  onOpenAddModal: () => void;
}

type StageFilter = 'Semua' | IdeaStage;

const STAGES: { value: StageFilter; label: string }[] = [
  { value: 'Semua', label: 'Semua Tahap' },
  { value: 'Ide Mentah', label: 'Ide Mentah' },
  { value: 'Riset & Konsep', label: 'Riset & Konsep' },
  { value: 'Eksekusi', label: 'Eksekusi' },
];

export function IdeasView({
  ideas,
  onToggleStep,
  onAddStep,
  onUpdateStage,
  onDeleteIdea,
  onOpenAddModal,
}: IdeasViewProps) {
  const [stageFilter, setStageFilter] = useState<StageFilter>('Semua');
  const [draftSteps, setDraftSteps] = useState<Record<number, string>>({});

  const filtered =
    stageFilter === 'Semua'
      ? ideas
      : ideas.filter((i) => i.stage === stageFilter);

  const handleAddStepSubmit = (ideaId: number) => {
    const text = (draftSteps[ideaId] || '').trim();
    if (!text) return;
    onAddStep(ideaId, text);
    setDraftSteps((prev) => ({ ...prev, [ideaId]: '' }));
  };

  return (
    <section
      className="kf-enter flex flex-col gap-4 sm:gap-5"
      aria-label="Perancangan Ide"
    >
      {/* Banner */}
      <div className="banner-ideas rounded-[20px] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 kf-icon-float shrink-0" strokeWidth={2} />
            <h1 className="font-headline font-bold text-[22px] leading-[28px]">
              Perancangan Ide
            </h1>
          </div>
          <p className="font-body text-[14px] leading-5 text-white/95">
            Pecah konsep menjadi langkah eksekusi yang terukur.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAddModal}
          className="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[12px] bg-white text-light-on-surface font-label text-[13px] font-bold shadow-sm hover:bg-white/95 active:scale-95 transition-all self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.4} />
          <span>Rancang Ide</span>
        </button>
      </div>

      {/* Stage Filter Controls */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {STAGES.map((st) => {
          const active = stageFilter === st.value;
          return (
            <button
              key={st.value}
              type="button"
              onClick={() => setStageFilter(st.value)}
              className={`min-h-[40px] px-4 py-2 rounded-full font-label text-[13px] font-bold whitespace-nowrap transition-all duration-150 active:scale-95 shrink-0 ${
                active
                  ? 'bg-accent-ideas text-white'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-accent-ideas/60'
              }`}
            >
              {st.label}
            </button>
          );
        })}
      </div>

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {filtered.length > 0 ? (
          filtered.map((idea) => (
            <article
              key={idea.id}
              className="rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-5 shadow-sm flex flex-col gap-3 justify-between"
            >
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="font-title font-bold text-[18px] leading-6 text-light-on-surface dark:text-dark-on-surface">
                      {idea.title}
                    </h2>
                    <select
                      aria-label={`Tahap untuk ${idea.title}`}
                      value={idea.stage}
                      onChange={(e) =>
                        onUpdateStage(idea.id, e.target.value as IdeaStage)
                      }
                      className="self-start bg-transparent font-label text-[12px] font-bold text-accent-ideas dark:text-[#D8B4FE] cursor-pointer focus:outline-none"
                    >
                      <option value="Ide Mentah">Ide Mentah</option>
                      <option value="Riset & Konsep">Riset &amp; Konsep</option>
                      <option value="Eksekusi">Eksekusi</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteIdea(idea.id)}
                    aria-label={`Hapus ide ${idea.title}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error hover:bg-light-error-container/50 dark:hover:bg-dark-error-container/40 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={2} />
                  </button>
                </header>

                <p className="font-body text-[14px] leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {idea.goal}
                </p>

                <div className="flex flex-col gap-1.5">
                  {idea.steps.map((step, idx) => (
                    <button
                      key={`${idea.id}-${idx}`}
                      type="button"
                      onClick={() => onToggleStep(idea.id, idx)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container text-left min-h-[40px] hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
                    >
                      {step.done ? (
                        <CheckSquare
                          className="w-[18px] h-[18px] text-accent-ideas dark:text-[#D8B4FE] shrink-0"
                          strokeWidth={2}
                        />
                      ) : (
                        <Square
                          className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                          strokeWidth={2}
                        />
                      )}
                      <span
                        className={`font-body text-[14px] leading-5 ${
                          step.done
                            ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {step.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddStepSubmit(idea.id);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <input
                  type="text"
                  value={draftSteps[idea.id] || ''}
                  onChange={(e) =>
                    setDraftSteps((prev) => ({
                      ...prev,
                      [idea.id]: e.target.value,
                    }))
                  }
                  placeholder="Tambah langkah eksekusi..."
                  className="flex-1 min-w-0 rounded-[10px] border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-3 py-2 font-body text-[13px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:border-accent-ideas"
                />
                <button
                  type="submit"
                  aria-label="Tambah langkah"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-accent-ideas text-white hover:opacity-90 active:scale-95 transition-all shrink-0"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.4} />
                </button>
              </form>
            </article>
          ))
        ) : (
          <div className="md:col-span-2 rounded-[16px] bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Belum ada ide pada tahap ini.
            </p>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[12px] bg-accent-ideas text-white font-label text-[13px] font-bold active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" strokeWidth={2.4} />
              <span>Rancang Ide Pertama</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
