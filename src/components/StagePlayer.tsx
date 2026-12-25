import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  Save,
  X,
  XCircle,
} from 'lucide-react';
import { scoreStageAnswers, STAGES } from '../data/questions';
import { StageDefinition } from '../types/game';

interface StagePlayerProps {
  stage: StageDefinition;
  initialAnswers: Record<string, string>;
  isLocked: boolean;
  saving: boolean;
  onBackToJourney: () => void;
  onSaveStage: (
    answers: Record<string, string>,
    correctCount: number,
    totalCount: number,
    goNext: boolean
  ) => Promise<void>;
  onSelectStage: (stageId: number) => void;
}

function getPreviewColor(name: string | undefined, fallback: string): string {
  if (name === 'blue') return '#1D4ED8';
  if (name === 'green') return '#15803D';
  if (name === 'white') return '#FFFFFF';
  if (name === 'red') return '#DC2626';
  if (name === 'black') return '#0F172A';
  if (name === 'yellow') return '#FACC15';
  return fallback;
}

export function StagePlayer({
  stage,
  initialAnswers,
  isLocked,
  saving,
  onBackToJourney,
  onSaveStage,
  onSelectStage,
}: StagePlayerProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setAnswers(initialAnswers);
    setFeedbackError(null);
    setSavedNotice(false);
  }, [stage.id, initialAnswers]);

  const itemIds = useMemo(() => {
    if (stage.trueFalseItems) return stage.trueFalseItems.map((i) => i.id);
    if (stage.traceSteps) return stage.traceSteps.map((i) => i.id);
    if (stage.tkinterBlanks) return stage.tkinterBlanks.map((i) => i.id);
    if (stage.mcqItems) return stage.mcqItems.map((i) => i.id);
    return [];
  }, [stage]);

  const answeredCount = itemIds.filter((id) => Boolean(answers[id])).length;
  const allAnswered = answeredCount === itemIds.length;
  const liveScore = scoreStageAnswers(stage, answers);

  const setAnswer = (id: string, value: string) => {
    if (isLocked) return;
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setFeedbackError(null);
    setSavedNotice(false);
  };

  const handleSave = async (goNext: boolean) => {
    if (isLocked) {
      if (goNext && stage.id < STAGES.length) onSelectStage(stage.id + 1);
      else onBackToJourney();
      return;
    }

    if (!allAnswered) {
      setFeedbackError(
        `يرجى الإجابة على جميع فقرات هذه المرحلة (${answeredCount} من ${itemIds.length}) قبل الحفظ.`
      );
      return;
    }

    setFeedbackError(null);
    await onSaveStage(answers, liveScore.correctCount, liveScore.totalCount, goNext);
    if (!goNext) setSavedNotice(true);
  };

  // Tkinter live preview geometry
  const tkTitle = answers.s9_q2 || 'Window';
  const tkBg = getPreviewColor(answers.s9_q3, '#CBD5E1');
  const tkY1 = Number(answers.s9_q4 || 100);
  const tkY2 = Number(answers.s9_q5 || 250);
  const tkOutline = getPreviewColor(answers.s9_q6, '#94A3B8');
  const rectX = 150;
  const rectW = 150;
  const rectY = Math.min(tkY1, tkY2);
  const rectH = Math.max(24, Math.abs(tkY2 - tkY1));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBackToJourney}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى خريطة المراحل
        </button>

        <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
          <span>
            المرحلة {stage.id} من {STAGES.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            المُجاب عليها: <strong className="text-slate-900">{answeredCount}</strong> /{' '}
            {itemIds.length}
          </span>
        </div>
      </div>

      {/* Stage Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-6">
        <p className="text-xs font-medium text-teal-800 mb-2">
          {stage.unitLabel} · صفحة الكتاب {stage.pageNumber}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          {stage.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">{stage.instructions}</p>

        {isLocked && (
          <div className="mt-5 flex items-center justify-between flex-wrap gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
              <Lock className="w-4 h-4 text-teal-700 shrink-0" />
              <span>الإجابات مقفلة للعرض فقط بعد اعتماد إكمال الرحلة.</span>
            </div>
            <span className="text-sm font-bold text-teal-800 tabular-nums">
              نتيجة المرحلة: {liveScore.correctCount} / {liveScore.totalCount}
            </span>
          </div>
        )}
      </div>

      {/* Question body by kind */}
      {stage.kind === 'true_false' && stage.trueFalseItems && (
        <div className="space-y-3.5">
          {stage.trueFalseItems.map((item) => {
            const val = answers[item.id];
            const isCorrect = val === item.correctAnswer;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 flex-1">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {item.number}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                        {item.statement}
                      </p>
                      {isLocked && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            {isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة'}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-slate-600">
                            الصواب:{' '}
                            <strong>{item.correctAnswer === 'true' ? 'صحيحة' : 'خطأ'}</strong> —{' '}
                            {item.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 mr-10 md:mr-0">
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => setAnswer(item.id, 'true')}
                      className={`inline-flex items-center justify-center gap-1.5 min-w-[96px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${
                        val === 'true'
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-800'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      صحيحة
                    </button>
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => setAnswer(item.id, 'false')}
                      className={`inline-flex items-center justify-center gap-1.5 min-w-[96px] px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${
                        val === 'false'
                          ? 'bg-rose-700 border-rose-700 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-rose-400 hover:text-rose-800'
                      }`}
                    >
                      <X className="w-4 h-4" />
                      خطأ
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {stage.kind === 'python_trace' && stage.traceSteps && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 lg:sticky lg:top-24">
            <div className="text-xs font-medium text-slate-400 mb-3">المقطع البرمجي (Python)</div>
            <pre className="font-mono text-sm leading-7 text-slate-100 overflow-x-auto">
              <code>{stage.codeSnippet}</code>
            </pre>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {stage.traceSteps.map((step) => {
              const val = answers[step.id];
              const isCorrect = val === step.correctAnswer;
              return (
                <div
                  key={step.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {step.number}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      {step.prompt}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {step.options.map((opt) => {
                      const selected = val === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isLocked}
                          onClick={() => setAnswer(step.id, opt)}
                          className={`w-full text-left font-mono text-xs sm:text-sm px-4 py-3 rounded-xl border transition-colors cursor-pointer disabled:cursor-default ${
                            selected
                              ? 'bg-teal-700 border-teal-700 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-400 hover:bg-white'
                          }`}
                          dir="ltr"
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isLocked && (
                    <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isCorrect ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة'}
                      </span>
                      <span>
                        الصواب: <code className="font-mono font-semibold">{step.correctAnswer}</code>{' '}
                        — {step.explanation}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stage.kind === 'tkinter_fill' && stage.tkinterBlanks && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Code & Blanks */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
              <div className="text-xs font-medium text-slate-400 mb-3">
                معاينة المقطع البرمجي بعد التعبئة
              </div>
              <pre className="font-mono text-xs sm:text-sm leading-7 text-slate-100 overflow-x-auto">
                <code>
{`from ${answers.s9_q1 || '________'} import*
window=Tk()
window.title("${answers.s9_q2 || '________'}")
canvas=Canvas(bg="${answers.s9_q3 || '________'}",width=400,height=400)
canvas.pack()
canvas.create_rectangle(150,${answers.s9_q4 || '____'},300,${answers.s9_q5 || '____'},width=3,
outline="${answers.s9_q6 || '________'}",fill="yellow")
window.mainloop()`}
                </code>
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stage.tkinterBlanks.map((blank) => {
                const val = answers[blank.id] || '';
                const isCorrect = val === blank.correctAnswer;
                return (
                  <div
                    key={blank.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4"
                  >
                    <label
                      htmlFor={blank.id}
                      className="block text-sm font-semibold text-slate-900 mb-2"
                    >
                      <span className="text-teal-700 ml-1 tabular-nums">{blank.number}.</span>
                      {blank.label}
                    </label>
                    <select
                      id={blank.id}
                      disabled={isLocked}
                      value={val}
                      onChange={(e) => setAnswer(blank.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer disabled:cursor-default"
                      dir="ltr"
                    >
                      <option value="">-- {blank.placeholder} --</option>
                      {blank.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {isLocked && (
                      <p className="mt-2 text-xs text-slate-600">
                        <span
                          className={`font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? 'صحيح' : 'خطأ'}
                        </span>{' '}
                        · الصواب: <code className="font-mono">{blank.correctAnswer}</code>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Window Preview matching PDF p.225 */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 lg:sticky lg:top-24">
            <h3 className="font-display text-base font-bold text-slate-900 mb-1">
              معاينة النافذة المستهدفة (تحديث فوري)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              طابقي الشكل مع الصورة في الكتاب: نافذة زرقاء بعنوان My Window وفي وسطها مربع أصفر
              بإطار أحمر.
            </p>

            <div className="rounded-xl overflow-hidden border border-slate-300 shadow-sm" dir="ltr">
              <div className="bg-slate-100 border-b border-slate-300 px-3 py-1.5 flex items-center justify-between text-xs text-slate-700">
                <span className="font-medium truncate">{tkTitle}</span>
                <div className="flex items-center gap-2 text-slate-500">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>
              <svg
                viewBox="0 0 400 400"
                className="w-full h-auto block"
                role="img"
                aria-label="معاينة لوحة tkinter"
              >
                <rect x="0" y="0" width="400" height="400" fill={tkBg} />
                <rect
                  x={rectX}
                  y={rectY}
                  width={rectW}
                  height={rectH}
                  fill="#FACC15"
                  stroke={tkOutline}
                  strokeWidth="6"
                />
              </svg>
            </div>
          </div>
        </div>
      )}

      {stage.kind === 'mcq_list' && stage.mcqItems && (
        <div className="space-y-4">
          {stage.mcqItems.map((item) => {
            const val = answers[item.id];
            const isCorrect = val === item.correctAnswer;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7 bg-slate-900 rounded-xl p-5 border border-slate-800">
                    <div className="text-xs text-slate-400 mb-2 tabular-nums">
                      الفقرة {item.number}
                    </div>
                    <pre className="font-mono text-sm leading-7 text-slate-100 overflow-x-auto">
                      <code>{item.code}</code>
                    </pre>
                  </div>

                  <div className="md:col-span-5">
                    <div className="text-sm font-semibold text-slate-800 mb-3">
                      ما القيمة التي ستتم طباعتها؟
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {item.options.map((opt) => {
                        const selected = val === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isLocked}
                            onClick={() => setAnswer(item.id, opt)}
                            className={`py-3 rounded-xl border font-mono text-base font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                              selected
                                ? 'bg-teal-700 border-teal-700 text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-teal-400 hover:bg-white'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isLocked && (
                      <div className="mt-3 text-xs text-slate-600">
                        <span
                          className={`font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة'}
                        </span>{' '}
                        · الصواب: <code className="font-mono font-semibold">{item.correctAnswer}</code>{' '}
                        — {item.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Alerts */}
      {feedbackError && (
        <div className="mt-6 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          {feedbackError}
        </div>
      )}
      {savedNotice && (
        <div className="mt-6 flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>تم حفظ إجابات المرحلة وإرسالها إلى المعلمة بنجاح.</span>
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => (stage.id > 1 ? onSelectStage(stage.id - 1) : onBackToJourney())}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          {stage.id > 1 ? 'المرحلة السابقة' : 'خريطة المراحل'}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {!isLocked && (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'جاري الحفظ...' : 'حفظ المرحلة'}
            </button>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-60"
          >
            {isLocked
              ? stage.id < STAGES.length
                ? 'المرحلة التالية'
                : 'العودة للخريطة'
              : saving
                ? 'جاري الإرسال...'
                : stage.id < STAGES.length
                  ? 'حفظ والانتقال للتالية'
                  : 'حفظ والعودة للاعتماد'}
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
