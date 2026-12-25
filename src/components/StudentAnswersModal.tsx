import { useEffect, useState } from 'react';
import { Award, CheckCircle2, CircleDashed, Lock, X, XCircle } from 'lucide-react';
import { STAGES } from '../data/questions';
import { fetchStageSubmissions } from '../lib/db';
import {
  SessionDoc,
  StageSubmissionDoc,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';

interface StudentAnswersModalProps {
  session: SessionDoc | null;
  onClose: () => void;
  onPrintCertificate: (session: SessionDoc) => void;
}

export function StudentAnswersModal({
  session,
  onClose,
  onPrintCertificate,
}: StudentAnswersModalProps) {
  const [submissions, setSubmissions] = useState<Record<number, StageSubmissionDoc>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!session) return;
    let active = true;
    setLoading(true);
    setError(null);
    fetchStageSubmissions(session.id)
      .then((data) => {
        if (active) setSubmissions(data);
      })
      .catch(() => {
        if (active) setError('تعذّر تحميل تفاصيل إجابات الطالبة.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [session]);

  if (!session) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl max-h-[88vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1 tabular-nums">
              <span>{session.classId}</span>
              <span aria-hidden="true">·</span>
              <span>
                {session.completedStagesCount} / {TOTAL_STAGES_COUNT} مراحل
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {session.totalCorrect} / {TOTAL_QUESTIONS_COUNT} ({session.scorePercent}%)
              </span>
              {session.isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-teal-700 font-semibold">
                    <Lock className="w-3 h-3" />
                    معتمدة ومقفلة
                  </span>
                </>
              )}
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              إجابات الطالبة: {session.studentName}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onPrintCertificate(session)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              شهادة الإنجاز
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-xl transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#F6F8FB]">
          {loading ? (
            <div className="text-center py-12 text-sm text-slate-500">جاري تحميل الإجابات...</div>
          ) : error ? (
            <div className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
              {error}
            </div>
          ) : (
            STAGES.map((stage) => {
              const sub = submissions[stage.id];
              return (
                <div
                  key={stage.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                      {stage.title}
                    </h3>
                    {sub ? (
                      <span className="text-xs font-bold text-teal-800 tabular-nums whitespace-nowrap">
                        {sub.correctCount} / {sub.totalCount}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 whitespace-nowrap">
                        <CircleDashed className="w-3.5 h-3.5" />
                        لم تُحل بعد
                      </span>
                    )}
                  </div>

                  {sub && (
                    <div className="divide-y divide-slate-100">
                      {stage.trueFalseItems?.map((item) => {
                        const ans = sub.answers[item.id];
                        const ok = ans === item.correctAnswer;
                        return (
                          <div
                            key={item.id}
                            className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
                          >
                            <span className="text-slate-700 flex-1">
                              <strong className="text-slate-500 ml-1.5 tabular-nums">
                                {item.number}.
                              </strong>
                              {item.statement}
                            </span>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-slate-600">
                                الحل:{' '}
                                <strong>{ans === 'true' ? 'صحيحة' : ans === 'false' ? 'خطأ' : '—'}</strong>
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                                  ok ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {ok ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    صحيح
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-3.5 h-3.5" />
                                    خطأ (الصواب: {item.correctAnswer === 'true' ? 'صحيحة' : 'خطأ'})
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        );
                      })}

                      {stage.traceSteps?.map((step) => {
                        const ans = sub.answers[step.id];
                        const ok = ans === step.correctAnswer;
                        return (
                          <div
                            key={step.id}
                            className="px-5 py-3 flex flex-col gap-1 text-xs sm:text-sm"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-slate-800">{step.prompt}</span>
                              <span
                                className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                                  ok ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                {ok ? 'صحيح' : 'خطأ'}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 flex flex-wrap gap-3">
                              <span>
                                إجابة الطالبة: <code className="font-mono">{ans || '—'}</code>
                              </span>
                              {!ok && (
                                <span>
                                  الصواب: <code className="font-mono">{step.correctAnswer}</code>
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}

                      {stage.tkinterBlanks?.map((blank) => {
                        const ans = sub.answers[blank.id];
                        const ok = ans === blank.correctAnswer;
                        return (
                          <div
                            key={blank.id}
                            className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                          >
                            <span className="text-slate-800 font-medium">{blank.label}</span>
                            <div className="flex items-center gap-3">
                              <code className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">
                                {ans || '—'}
                              </code>
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  ok ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                {ok ? 'صحيح' : `خطأ (${blank.correctAnswer})`}
                              </span>
                            </div>
                          </div>
                        );
                      })}

                      {stage.mcqItems?.map((item) => {
                        const ans = sub.answers[item.id];
                        const ok = ans === item.correctAnswer;
                        return (
                          <div
                            key={item.id}
                            className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                          >
                            <span className="text-slate-800">
                              فقرة {item.number}:{' '}
                              <code className="font-mono text-xs text-slate-600">
                                {item.code.replace('\n', ' ; ')}
                              </code>
                            </span>
                            <div className="flex items-center gap-3">
                              <code className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">
                                {ans || '—'}
                              </code>
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  ok ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                {ok ? 'صحيح' : `خطأ (${item.correctAnswer})`}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
