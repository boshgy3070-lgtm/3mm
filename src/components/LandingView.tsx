import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import {
  CLASS_LIST,
  ClassId,
  SCHOOL_NAME,
  SessionDoc,
  SUBJECT_NAME,
  TEACHER_DEFAULT_NAME,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';

interface LandingViewProps {
  activeSession: SessionDoc | null;
  creating: boolean;
  error: string | null;
  onStartNew: (name: string, classId: ClassId) => Promise<void>;
  onResumeActive: () => void;
  onOpenCertificate: () => void;
  onSignOutStudent: () => void;
  onOpenLeaderboard: () => void;
  onOpenTeacher: () => void;
}

export function LandingView({
  activeSession,
  creating,
  error,
  onStartNew,
  onResumeActive,
  onOpenCertificate,
  onSignOutStudent,
  onOpenLeaderboard,
  onOpenTeacher,
}: LandingViewProps) {
  const [name, setName] = useState('');
  const [classId, setClassId] = useState<ClassId>('3م / أ');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, ' ');
    if (cleaned.length < 2) {
      setLocalError('يرجى كتابة اسم الطالبة أو المجموعة (حرفان على الأقل).');
      return;
    }
    if (cleaned.length > 80) {
      setLocalError('الاسم طويل جدًا، يرجى اختصاره إلى أقل من 80 حرفًا.');
      return;
    }
    setLocalError(null);
    await onStartNew(cleaned, classId);
  };

  const displayError = localError || error;

  return (
    <div className="pattern-grid">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Right editorial column */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-7 sm:p-10">
            <div>
              <p className="text-sm font-medium text-teal-800 mb-3">
                {SCHOOL_NAME} · {SUBJECT_NAME} · الصف الثالث المتوسط
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-900 leading-[1.28] mb-5">
                اختبري مهاراتك الرقمية عبر ١٢ مرحلة تفاعلية مشوّقة
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                رحلة تعليمية متكاملة تغطي الأمن السيبراني، الخصوصية الرقمية، قواعد البيانات،
                التجارة الإلكترونية، والبرمجة بلغة بايثون. تصل إجاباتك مباشرة إلى المعلمة مع
                ترتيب لوحة الصدارة وشهادة إنجاز قابلة للطباعة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-slate-900 tabular-nums">
                      {TOTAL_STAGES_COUNT} مرحلة
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {TOTAL_QUESTIONS_COUNT} فقرة تفاعلية
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-slate-900">
                      لوحة صدارة حيّة
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      حسب الإنجاز وصحة الحل
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-slate-900">
                      شهادة إنجاز
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      قابلة للطباعة باسمك
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
              <span>
                إعداد معلمة المهارات الرقمية بمتوسطة ديجمة /{' '}
                <strong className="text-slate-900 font-semibold">{TEACHER_DEFAULT_NAME}</strong>
              </span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="text-teal-700 hover:text-teal-900 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  استعراض الصدارة
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenTeacher}
                  className="text-slate-700 hover:text-slate-900 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  دخول المعلمة
                </button>
              </div>
            </div>
          </div>

          {/* Left entry form column */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            {activeSession ? (
              <div className="mb-6 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 mb-2">
                  {activeSession.isCompleted ? (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>رحلة مكتملة ومعتمدة</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>رحلة محفوظة على هذا الجهاز</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-xl font-bold text-slate-900 mb-1">
                  مرحبًا، {activeSession.studentName}
                </h2>
                <p className="text-sm text-slate-600 tabular-nums mb-4">
                  الفصل: {activeSession.classId} · المراحل المكتملة:{' '}
                  {activeSession.completedStagesCount} / {TOTAL_STAGES_COUNT} · الإجابات الصحيحة:{' '}
                  {activeSession.totalCorrect} / {TOTAL_QUESTIONS_COUNT}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onResumeActive}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {activeSession.isCompleted ? 'عرض إجاباتي' : 'متابعة الرحلة'}
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  {activeSession.isCompleted && (
                    <button
                      type="button"
                      onClick={onOpenCertificate}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      طباعة الشهادة
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onSignOutStudent}
                    className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    دخول اسم جديد
                  </button>
                </div>
              </div>
            ) : null}

            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-1.5">
                {activeSession ? 'أو ابدئي رحلة جديدة' : 'ابدئي الرحلة التعليمية'}
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                اكتبي اسمك أو اسم المجموعة ثم اختاري فصلك الدراسي.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-semibold text-slate-800 mb-2"
                  >
                    اسم الطالبة أو المجموعة
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: سارة محمد أو مجموعة التميّز"
                      maxLength={80}
                      className="w-full pr-10 pl-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-semibold text-slate-800 mb-2"
                  >
                    اختاري الفصل
                  </label>
                  <select
                    id="student-class"
                    value={classId}
                    onChange={(e) => setClassId(e.target.value as ClassId)}
                    className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition-colors cursor-pointer"
                  >
                    {CLASS_LIST.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                {displayError && (
                  <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                    {displayError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={creating}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  {creating ? 'جاري تسجيل الدخول...' : 'بدء التحدي الرقمي'}
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
              <span>تُحفظ الإجابات تلقائيًا، وتُقفل نهائيًا بعد اعتماد إنهاء الرحلة.</span>
            </div>
          </div>
        </div>

        {/* Clean 3-column curriculum overview row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-medium text-teal-800 mb-1.5">المراحل 1 – 2</div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1.5">
              الأمن السيبراني والخصوصية
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              حماية البيانات، هجمات الفدية، النوافذ المنبثقة، وإعدادات الخصوصية في الشبكات الاجتماعية.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-medium text-teal-800 mb-1.5">المراحل 3 – 6</div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1.5">
              قواعد البيانات والتجارة الإلكترونية
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              العلاقات والاستعلامات والتقارير، نماذج التجارة الإلكترونية، ووسائل الدفع الآمن عبر الإنترنت.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-medium text-teal-800 mb-1.5">المراحل 7 – 12</div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1.5">
              البرمجة بلغة بايثون
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              تتبع مخرجات القوائم والقواميس، مكتبة tkinter الرسومية، القوائم المتداخلة، ومعالجة الملفات.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
