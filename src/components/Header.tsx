import { AppView, SessionDoc } from '../types/game';

interface HeaderProps {
  currentView: AppView;
  activeSession: SessionDoc | null;
  onNavigate: (view: AppView) => void;
}

export function Header({ currentView, activeSession, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-teal-700 transition-colors"
        >
          رحلة التحدي الرقمي
        </button>

        <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-600 overflow-x-auto">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'landing'
                ? 'border-teal-700 text-teal-800 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            الرئيسية
          </button>
          {activeSession && (
            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentView === 'journey' || currentView === 'stage'
                  ? 'border-teal-700 text-teal-800 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              رحلتي
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'leaderboard'
                ? 'border-teal-700 text-teal-800 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            لوحة الصدارة
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('teacher')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'teacher'
                ? 'bg-slate-900 text-white'
                : 'bg-teal-700 hover:bg-teal-800 text-white'
            }`}
          >
            بوابة المعلمة
          </button>
        </div>
      </div>
    </header>
  );
}
