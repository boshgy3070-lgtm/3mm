import {
  Award,
  CheckCircle2,
  ChevronLeft,
  CircleDashed,
  Code2,
  Lock,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { STAGES } from '../data/questions';
import {
  SessionDoc,
  StageSubmissionDoc,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';

interface JourneyMapProps {
  session: SessionDoc;
  submissions: Record<number, StageSubmissionDoc>;
  completing: boolean;
  onSelectStage: (stageId: number) => void;
  onRequestComplete: () => void;
  onOpenCertificate: () => void;
  onOpenLeaderboard: () => void;
}

export function JourneyMap({
  session,
  submissions,
  completing,
  onSelectStage,
  onRequestComplete,
  onOpenCertificate,
  onOpenLeaderboard,
}: JourneyMapProps) {
  const completedCount = session.completedStagesCount;
  const progressPct = Math.round((completedCount / TOTAL_STAGES_COUNT) * 100);
  const allStagesAnswered = completedCount === TOTAL_STAGES_COUNT;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Summary Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              <span>{session.classId}</span>
              <span aria-hidden="true">·</span>
              <span>
                {session.isCompleted ? 'الحالة: مكتملة ومقفلة' : 'الحالة: قيد الإنجاز'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
              رحلة الطالبة: {session.studentName}
            </h1>
            <p className="text-sm text-slate-600 tabular-nums">
              أنجزتِ {completedCount} من أصل {TOTAL_STAGES_COUNT} مرحلة · الإجابات الصحيحة:{' '}
              <strong className="text-slate-900">{session.totalCorrect}</strong> من{' '}
              {TOTAL_QUESTIONS_COUNT} ({session.scorePercent}%)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-600" />
              لوحة الصدارة
            </button>

            {session.isCompleted ? (
              <button
                type="button"
                onClick={onOpenCertificate}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Award className="w-4 h-4" />
                عرض وطباعة الشهادة
              </button>
            ) : (
              <button
                type="button"
                onClick={onRequestComplete}
                disabled={completing || completedCount === 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4" />
                {allStagesAnswered ? 'إنهاء الرحلة واعتماد الإجابات' : 'إنهاء الرحلة المبكر'}
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2 tabular-nums">
            <span>تقدم المراحل</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {session.isCompleted && (
          <div className="mt-5 flex items-center gap-2.5 text-sm text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-4 py-3">
            <Lock className="w-4 h-4 shrink-0 text-teal-700" />
            <span>
              تم اعتماد إجاباتك وإغلاق الرحلة نهائيًا. لا يمكن تعديل الإجابات بعد الإكمال، ويمكنك
              مراجعة حلك أو طباعة شهادة الإنجاز.
            </span>
          </div>
        )}
      </div>

      {/* 12 Stage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {STAGES.map((stage) => {
          const sub = submissions[stage.id];
          const isDone = Boolean(sub);
          const isPython = stage.id >= 7;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`group text-right bg-white border rounded-2xl p-6 transition-colors cursor-pointer flex flex-col justify-between ${
                isDone
                  ? 'border-teal-200 hover:border-teal-400'
                  : 'border-slate-200 hover:border-teal-500'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    المرحلة {stage.id} · ص {stage.pageNumber}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isDone ? 'text-teal-700' : 'text-slate-500'
                    }`}
                  >
                    {isDone ? (
                      <>
                        {session.isCompleted ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        {session.isCompleted ? 'مقفلة' : 'مكتملة'}
                      </>
                    ) : (
                      <>
                        <CircleDashed className="w-3.5 h-3.5" />
                        غير محلولة
                      </>
                    )}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors mb-1.5">
                  {stage.shortTitle}
                </h3>
                <p className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
                  {isPython && <Code2 className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{stage.unitLabel}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="text-slate-600 tabular-nums">
                  {isDone ? (
                    <>
                      الدرجة:{' '}
                      <strong className="text-slate-900">
                        {sub.correctCount} / {sub.totalCount}
                      </strong>
                    </>
                  ) : (
                    <span>{stage.itemCount} فقرة</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-teal-700 group-hover:text-teal-900">
                  {session.isCompleted ? 'مراجعة' : isDone ? 'تعديل' : 'ابدئي'}
                  <ChevronLeft className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
