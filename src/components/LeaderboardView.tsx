import { Award, CheckCircle2, Clock, Medal, Trophy } from 'lucide-react';
import { sortSessionsForLeaderboard } from '../lib/db';
import {
  CLASS_LIST,
  ClassId,
  SessionDoc,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';

interface LeaderboardViewProps {
  sessions: SessionDoc[];
  classFilter: ClassId | 'all';
  loading: boolean;
  error: string | null;
  embedded?: boolean;
  onChangeClassFilter: (cls: ClassId | 'all') => void;
  onPrintCertificate?: (session: SessionDoc) => void;
}

export function LeaderboardView({
  sessions,
  classFilter,
  loading,
  error,
  embedded = false,
  onChangeClassFilter,
  onPrintCertificate,
}: LeaderboardViewProps) {
  const ranked = sortSessionsForLeaderboard(sessions);
  const topThree = ranked.slice(0, 3);

  return (
    <div className={embedded ? '' : 'max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10'}>
      {!embedded && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-teal-800 mb-1.5">
              الترتيب المباشر حسب الإنجاز وصحة الإجابات
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              لوحة الصدارة
            </h1>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <button
              type="button"
              onClick={() => onChangeClassFilter('all')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                classFilter === 'all'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              جميع الفصول
            </button>
            {CLASS_LIST.map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => onChangeClassFilter(cls)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  classFilter === cls
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
          جاري تحميل لوحة الصدارة...
        </div>
      ) : ranked.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <Trophy className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="font-display text-lg font-bold text-slate-800 mb-1">
            لا توجد نتائج مسجّلة حتى الآن
          </p>
          <p className="text-sm text-slate-500">
            عند بدء الطالبات في حل المراحل ستظهر أسماؤهن وترتيبهن هنا مباشرة.
          </p>
        </div>
      ) : (
        <>
          {/* Top 3 Podium */}
          {topThree.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {topThree.map((entry, idx) => {
                const isFirst = idx === 0;
                const rankLabel = idx === 0 ? 'المركز الأول' : idx === 1 ? 'المركز الثاني' : 'المركز الثالث';
                return (
                  <div
                    key={entry.id}
                    className={`bg-white border rounded-2xl p-6 ${
                      isFirst ? 'border-amber-300' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                          isFirst
                            ? 'text-amber-700'
                            : idx === 1
                              ? 'text-slate-600'
                              : 'text-orange-700'
                        }`}
                      >
                        {isFirst ? (
                          <Trophy className="w-4 h-4" />
                        ) : (
                          <Medal className="w-4 h-4" />
                        )}
                        {rankLabel}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{entry.classId}</span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold text-slate-900 truncate mb-2">
                      {entry.studentName}
                    </h3>
                    <div className="flex items-center justify-between text-sm text-slate-600 tabular-nums pt-3 border-t border-slate-100">
                      <span>
                        الصواب: <strong className="text-slate-900">{entry.totalCorrect}</strong> /{' '}
                        {TOTAL_QUESTIONS_COUNT}
                      </span>
                      <span className="font-bold text-teal-800">{entry.scorePercent}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Ranked Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="py-3.5 px-4 w-16">الترتيب</th>
                    <th className="py-3.5 px-4">اسم الطالبة / المجموعة</th>
                    <th className="py-3.5 px-4">الفصل</th>
                    <th className="py-3.5 px-4">المراحل المنجزة</th>
                    <th className="py-3.5 px-4">الإجابات الصحيحة</th>
                    <th className="py-3.5 px-4">النسبة</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    {onPrintCertificate && <th className="py-3.5 px-4">الشهادة</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ranked.map((entry, idx) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-700 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {entry.studentName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{entry.classId}</td>
                      <td className="py-3.5 px-4 text-slate-700 tabular-nums">
                        {entry.completedStagesCount} / {TOTAL_STAGES_COUNT}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 tabular-nums">
                        {entry.totalCorrect} / {TOTAL_QUESTIONS_COUNT}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-teal-800 tabular-nums">
                        {entry.scorePercent}%
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${
                            entry.isCompleted ? 'text-emerald-700' : 'text-slate-600'
                          }`}
                        >
                          {entry.isCompleted ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              مكتملة
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5" />
                              قيد الإنجاز
                            </>
                          )}
                        </span>
                      </td>
                      {onPrintCertificate && (
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => onPrintCertificate(entry)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 cursor-pointer whitespace-nowrap"
                          >
                            <Award className="w-3.5 h-3.5" />
                            طباعة
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
