import { Award, Printer, X } from 'lucide-react';
import { formatArabicDate } from '../lib/db';
import {
  SCHOOL_NAME,
  SessionDoc,
  SUBJECT_NAME,
  TEACHER_DEFAULT_NAME,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';

interface CertificateModalProps {
  session: SessionDoc | null;
  onClose: () => void;
}

function getHonorRating(scorePercent: number): string {
  if (scorePercent >= 90) return 'ممتاز ومتميّز';
  if (scorePercent >= 80) return 'جيّد جدًا مرتفع';
  if (scorePercent >= 70) return 'جيّد جدًا';
  if (scorePercent >= 60) return 'جيّد';
  return 'مُنجِز للتحدي';
}

export function CertificateModal({ session, onClose }: CertificateModalProps) {
  if (!session) return null;

  const dateText = formatArabicDate(session.completedAt ?? session.updatedAt);
  const honor = getHonorRating(session.scorePercent);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Controls (hidden in print) */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 no-print">
          <h3 className="font-display text-base font-bold text-slate-900">
            معاينة شهادة الإنجاز
          </h3>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              طباعة / حفظ كـ PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-xl transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate */}
        <div className="p-4 sm:p-6 bg-white">
          <div
            id="printable-certificate"
            dir="rtl"
            className="relative bg-white border-[3px] border-teal-800 p-2 rounded-xl"
          >
            <div className="border border-amber-500/80 rounded-lg px-6 sm:px-12 py-10 sm:py-12 text-center bg-gradient-to-b from-amber-50/30 via-white to-teal-50/25">
              {/* Top emblem */}
              <div className="flex items-center justify-center gap-2 text-teal-800 mb-3">
                <Award className="w-10 h-10 text-amber-600" />
              </div>

              <p className="text-xs sm:text-sm font-semibold text-teal-800 tracking-wide mb-2">
                {SCHOOL_NAME} · مادة {SUBJECT_NAME} · الصف الثالث المتوسط
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mb-3">
                شهادة شكر وإنجاز
              </h1>

              <div className="w-32 h-0.5 bg-amber-500 mx-auto mb-6" />

              <p className="text-sm sm:text-base text-slate-600 mb-3">
                تتشرف معلمة المهارات الرقمية بتقديم هذه الشهادة للطالبة / المجموعة المتميزة:
              </p>

              <div className="font-display text-2xl sm:text-4xl font-extrabold text-teal-900 mb-2 py-2 border-b-2 border-teal-700/25 max-w-xl mx-auto">
                {session.studentName}
              </div>

              <p className="text-sm sm:text-base font-medium text-slate-700 mb-6">
                من الفصل الدراسي: <strong className="text-slate-900">{session.classId}</strong>
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8">
                وذلك لإتمامها بنجاح رحلة التحدي الرقمي التفاعلية في مقرر {SUBJECT_NAME}،
                وحصولها على تقدير{' '}
                <strong className="text-teal-800 font-bold">({honor})</strong>، متمنين لها
                دوام التوفيق والتميز العلمي.
              </p>

              {/* Achievement summary strip */}
              <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto border-y border-slate-200 py-4 mb-8 tabular-nums">
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">المراحل المنجزة</div>
                  <div className="font-display text-lg font-extrabold text-slate-900">
                    {session.completedStagesCount} / {TOTAL_STAGES_COUNT}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">الإجابات الصحيحة</div>
                  <div className="font-display text-lg font-extrabold text-slate-900">
                    {session.totalCorrect} / {TOTAL_QUESTIONS_COUNT}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">نسبة الإتقان</div>
                  <div className="font-display text-lg font-extrabold text-teal-800">
                    {session.scorePercent}%
                  </div>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto pt-2 text-sm">
                <div>
                  <div className="text-xs text-slate-500 mb-1">تاريخ الإصدار</div>
                  <div className="font-semibold text-slate-800">{dateText}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">
                    إعداد معلمة المهارات الرقمية بمتوسطة ديجمة
                  </div>
                  <div className="font-display text-lg font-bold text-slate-900">
                    أ. {TEACHER_DEFAULT_NAME}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
