import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  EventModal,
  FinanceModal,
  IdeaModal,
  ModalKind,
  NotificationsModal,
  SettingsModal,
  TaskModal,
} from './components/Modals';
import { Sidebar } from './components/Sidebar';
import { FinanceView } from './components/views/FinanceView';
import { HomeView } from './components/views/HomeView';
import { IdeasView } from './components/views/IdeasView';
import { PlanningView } from './components/views/PlanningView';
import { ScheduleView } from './components/views/ScheduleView';
import { SheetView } from './components/views/SheetView';
import {
  CalendarSettings,
  EventType,
  FinanceItem,
  INITIAL_STATE,
  IdeaStage,
  KarsaFlowState,
  PAGE_META,
  PageId,
  ScheduleEvent,
  SheetTabId,
  TaskItem,
} from './types/karsaflow';
import { getTodayIso } from './utils/format';

const STORAGE_KEY = 'karsaflow_workspace_v1';

function loadState(): KarsaFlowState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<KarsaFlowState>;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_STATE.tasks,
      finance: Array.isArray(parsed.finance) ? parsed.finance : INITIAL_STATE.finance,
      ideas: Array.isArray(parsed.ideas) ? parsed.ideas : INITIAL_STATE.ideas,
      events: Array.isArray(parsed.events) ? parsed.events : INITIAL_STATE.events,
      focusLevel:
        typeof parsed.focusLevel === 'number'
          ? parsed.focusLevel
          : INITIAL_STATE.focusLevel,
      settings: {
        ...INITIAL_STATE.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

function getInitialPage(): PageId {
  try {
    const param = new URLSearchParams(window.location.search).get('page');
    if (param && param in PAGE_META) return param as PageId;
  } catch {
    // Ignore invalid URL environments
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [state, setState] = useState<KarsaFlowState>(loadState);
  const [modal, setModal] = useState<ModalKind>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2300);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const meta = PAGE_META[activePage];
    const classes = ['font-body', 'antialiased', 'overflow-x-hidden', meta.themeClass];
    if (state.settings.darkMode) {
      classes.push('dark');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.body.className = classes.join(' ');
  }, [activePage, state.settings.darkMode]);

  const activeTaskCount = state.tasks.filter((t) => !t.done).length;
  const activeMeta = PAGE_META[activePage];

  const handleToggleTask = (id: number) => {
    let nextDone = false;
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== id) return t;
        nextDone = !t.done;
        return { ...t, done: nextDone };
      }),
    }));
    showToast(nextDone ? 'Target ditandai selesai' : 'Target dibuka kembali');
  };

  const handleAddTask = (data: Omit<TaskItem, 'id' | 'done'>) => {
    const id = Date.now();
    setState((prev) => {
      const nextEvents =
        prev.settings.autoSyncTasks && data.category === 'Lomba'
          ? [
              {
                id: id + 1,
                title: data.title,
                type: 'Lomba' as EventType,
                date: data.date,
                time: data.time,
                location: 'KarsaFlow Planning',
              },
              ...prev.events,
            ]
          : prev.events;

      return {
        ...prev,
        tasks: [{ id, ...data, done: false }, ...prev.tasks],
        events: nextEvents,
      };
    });
    showToast(
      state.settings.autoSyncTasks && data.category === 'Lomba'
        ? 'Target ditambahkan & disinkronkan ke Jadwal'
        : 'Target baru ditambahkan'
    );
  };

  const handleUpdateTask = (id: number, patch: Partial<TaskItem>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  };

  const handleDeleteTask = (id: number) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
    showToast('Target dihapus');
  };

  const handleAddFinance = (data: Omit<FinanceItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      finance: [{ id: Date.now(), ...data }, ...prev.finance],
    }));
    showToast('Transaksi tersimpan');
  };

  const handleUpdateFinance = (id: number, patch: Partial<FinanceItem>) => {
    setState((prev) => ({
      ...prev,
      finance: prev.finance.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  };

  const handleDeleteFinance = (id: number) => {
    setState((prev) => ({
      ...prev,
      finance: prev.finance.filter((f) => f.id !== id),
    }));
    showToast('Transaksi dihapus');
  };

  const handleAddIdea = (data: {
    title: string;
    stage: IdeaStage;
    goal: string;
    firstStep: string;
  }) => {
    setState((prev) => ({
      ...prev,
      ideas: [
        {
          id: Date.now(),
          title: data.title,
          stage: data.stage,
          goal: data.goal,
          steps: [{ text: data.firstStep, done: false }],
        },
        ...prev.ideas,
      ],
    }));
    showToast('Ide baru tersimpan');
  };

  const handleToggleIdeaStep = (ideaId: number, stepIndex: number) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.map((idea) => {
        if (idea.id !== ideaId) return idea;
        return {
          ...idea,
          steps: idea.steps.map((st, idx) =>
            idx === stepIndex ? { ...st, done: !st.done } : st
          ),
        };
      }),
    }));
  };

  const handleAddIdeaStep = (ideaId: number, text: string) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.map((idea) =>
        idea.id === ideaId
          ? { ...idea, steps: [...idea.steps, { text, done: false }] }
          : idea
      ),
    }));
    showToast('Langkah ditambahkan');
  };

  const handleUpdateIdeaStage = (ideaId: number, stage: IdeaStage) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.map((idea) =>
        idea.id === ideaId ? { ...idea, stage } : idea
      ),
    }));
    showToast(`Tahap diubah ke ${stage}`);
  };

  const handleDeleteIdea = (ideaId: number) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.filter((i) => i.id !== ideaId),
    }));
    showToast('Ide dihapus');
  };

  const handleAddEvent = (data: Omit<ScheduleEvent, 'id'>) => {
    setState((prev) => ({
      ...prev,
      events: [{ id: Date.now(), ...data }, ...prev.events],
    }));
    showToast('Jadwal baru ditambahkan');
  };

  const handleUpdateEvent = (id: number, patch: Partial<ScheduleEvent>) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const handleDeleteEvent = (id: number) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== id),
    }));
    showToast('Jadwal dihapus');
  };

  const handleAddSheetRow = (tab: SheetTabId) => {
    const id = Date.now();
    if (tab === 'tasks') {
      setState((prev) => ({
        ...prev,
        tasks: [
          ...prev.tasks,
          {
            id,
            title: 'Target Tambahan Baru',
            category: 'Harian',
            priority: 'Normal',
            date: '2026-12-25',
            time: '09:00',
            done: false,
          },
        ],
      }));
    } else if (tab === 'finance_pribadi') {
      setState((prev) => ({
        ...prev,
        finance: [
          ...prev.finance,
          {
            id,
            scope: 'Pribadi',
            type: 'Pengeluaran',
            amount: 100000,
            category: 'Umum',
            desc: 'Transaksi Baru',
            date: getTodayIso(),
          },
        ],
      }));
    } else {
      setState((prev) => ({
        ...prev,
        events: [
          ...prev.events,
          {
            id,
            title: 'Agenda Baru',
            type: 'Acara',
            date: '2026-12-26',
            time: '10:00',
            location: 'Online',
          },
        ],
      }));
    }
    showToast('Baris baru ditambahkan');
  };

  const handleUpdateSettings = (patch: Partial<CalendarSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleResetDemoData = () => {
    setState(INITIAL_STATE);
    showToast('Data awal dipulihkan');
  };

  return (
    <div className="min-h-screen text-light-on-surface dark:text-dark-on-surface">
      <AmbientBackground particleRgb={activeMeta.particleRgb} />

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
          onOpenSettings={() => setModal('settings')}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <Header
            activePage={activePage}
            activeTaskCount={activeTaskCount}
            onOpenNotifications={() => setModal('notifications')}
            onOpenSettings={() => setModal('settings')}
          />

          <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-28 lg:pb-8">
            {activePage === 'home' && (
              <HomeView
                tasks={state.tasks}
                finance={state.finance}
                events={state.events}
                focusLevel={state.focusLevel}
                onFocusChange={(focusLevel) =>
                  setState((prev) => ({ ...prev, focusLevel }))
                }
                onNavigate={setActivePage}
              />
            )}

            {activePage === 'planning' && (
              <PlanningView
                tasks={state.tasks}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                onOpenAddModal={() => setModal('task')}
              />
            )}

            {activePage === 'finance' && (
              <FinanceView
                finance={state.finance}
                onDeleteFinance={handleDeleteFinance}
                onOpenAddModal={() => setModal('finance')}
                onNavigate={setActivePage}
              />
            )}

            {activePage === 'sheet' && (
              <SheetView
                tasks={state.tasks}
                finance={state.finance}
                events={state.events}
                onUpdateTask={handleUpdateTask}
                onUpdateFinance={handleUpdateFinance}
                onUpdateEvent={handleUpdateEvent}
                onAddSheetRow={handleAddSheetRow}
                onDeleteTask={handleDeleteTask}
                onDeleteFinance={handleDeleteFinance}
                onDeleteEvent={handleDeleteEvent}
                onNotify={showToast}
              />
            )}

            {activePage === 'ideas' && (
              <IdeasView
                ideas={state.ideas}
                onToggleStep={handleToggleIdeaStep}
                onAddStep={handleAddIdeaStep}
                onUpdateStage={handleUpdateIdeaStage}
                onDeleteIdea={handleDeleteIdea}
                onOpenAddModal={() => setModal('idea')}
              />
            )}

            {activePage === 'schedule' && (
              <ScheduleView
                events={state.events}
                onDeleteEvent={handleDeleteEvent}
                onOpenAddModal={() => setModal('event')}
                onNotify={showToast}
              />
            )}
          </main>
        </div>

        <MobileNav activePage={activePage} onNavigate={setActivePage} />
      </div>

      {/* Modals */}
      {modal === 'task' && (
        <TaskModal onClose={() => setModal(null)} onSubmit={handleAddTask} />
      )}
      {modal === 'finance' && (
        <FinanceModal
          onClose={() => setModal(null)}
          onSubmit={handleAddFinance}
        />
      )}
      {modal === 'idea' && (
        <IdeaModal onClose={() => setModal(null)} onSubmit={handleAddIdea} />
      )}
      {modal === 'event' && (
        <EventModal onClose={() => setModal(null)} onSubmit={handleAddEvent} />
      )}
      {modal === 'notifications' && (
        <NotificationsModal
          tasks={state.tasks}
          onClose={() => setModal(null)}
          onToggleTask={handleToggleTask}
        />
      )}
      {modal === 'settings' && (
        <SettingsModal
          settings={state.settings}
          events={state.events}
          onClose={() => setModal(null)}
          onUpdateSettings={handleUpdateSettings}
          onResetDemoData={handleResetDemoData}
          onNotify={showToast}
        />
      )}

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Toast Feedback */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-[92px] lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface font-label text-[12px] font-bold shadow-lg pointer-events-none transition-opacity duration-200 whitespace-nowrap ${
          toastMessage ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toastMessage || ''}
      </div>
    </div>
  );
}
