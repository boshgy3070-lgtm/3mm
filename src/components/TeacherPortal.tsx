import React, { useMemo, useState } from 'react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  CopyCheck,
  Eye,
  LogOut,
  Search,
  ShieldCheck,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import {
  deleteMultipleStudents,
  deleteStudentWithAnswers,
  findDuplicateGroups,
  transferStudentClass,
} from '../lib/db';
import { auth, googleProvider } from '../lib/firebase';
import {
  ADMIN_EMAIL,
  CLASS_LIST,
  ClassId,
  SCHOOL_NAME,
  SessionDoc,
  SUBJECT_NAME,
  TEACHER_DEFAULT_NAME,
  TOTAL_QUESTIONS_COUNT,
  TOTAL_STAGES_COUNT,
} from '../types/game';
import { ConfirmDialog } from './ConfirmDialog';
import { LeaderboardView } from './LeaderboardView';

interface TeacherPortalProps {
  sessions: SessionDoc[];
  classFilter: ClassId | 'all';
  loading: boolean;
  error: string | null;
  teacherUser: User | null;
  teacherName: string;
  teacherEntered: boolean;
  onEnterTeacher: (name: string, cls: ClassId | 'all') => void;
  onExitTeacher: () => void;
  onChangeClassFilter: (cls: ClassId | 'all') => void;
  onViewAnswers: (session: SessionDoc) => void;
  onPrintCertificate: (session: SessionDoc) => void;
}

export function TeacherPortal({
  sessions,
  classFilter,
  loading,
  error,
  teacherUser,
  teacherName,
  teacherEntered,
  onEnterTeacher,
  onExitTeacher,
  onChangeClassFilter,
  onViewAnswers,
  onPrintCertificate,
}: TeacherPortalProps) {
  const [nameInput, setNameInput] = useState(teacherName || TEACHER_DEFAULT_NAME);
  const [classInput, setClassInput] = useState<ClassId | 'all'>(classFilter);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'students' | 'leaderboard' | 'duplicates'>('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<SessionDoc | null>(null);
  const [cleanupDialogOpen, setCleanupDialogOpen] = useState(false);

  const isVerifiedAdmin = Boolean(
    teacherUser &&
      teacherUser.emailVerified &&
      teacherUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const duplicates = useMemo(() => findDuplicateGroups(sessions), [sessions]);
  const totalDuplicateExtras = useMemo(
    () => duplicates.reduce((sum, g) => sum + (g.sessions.length - 1), 0),
    [duplicates]
  );

  const filteredStudents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = [...sessions].sort((a, b) => {
      const tA = a.updatedAt?.toMillis() ?? 0;
      const tB = b.updatedAt?.toMillis() ?? 0;
      return tB - tA;
    });
    if (!q) return list;
    return list.filter(
      (s) => s.studentName.toLowerCase().includes(q) || s.classId.toLowerCase().includes(q)
    );
  }, [sessions, searchTerm]);

  const completedCount = sessions.filter((s) => s.isCompleted).length;
  const avgScore =
    sessions.length > 0
      ? Math.round(sessions.reduce((sum, s) => sum + s.scorePercent, 0) / sessions.length)
      : 0;

  const handleTeacherEnter = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nameInput.trim();
    if (clean.length < 2) {
      setLoginError('يرجى كتابة اسم المعلمة للدخول إلى لوحة المتابعة.');
      return;
    }
    setLoginError(null);
    onEnterTeacher(clean, classInput);
  };

  const handleGoogleSignIn = async () => {
    setActionError(null);
    setActionNotice(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        setActionError(
          `تم تسجيل الدخول بحساب (${cred.user.email})، ولكن صلاحيات الحذف والنقل مخصصة لحساب المعلمة المعتمد (${ADMIN_EMAIL}).`
        );
      } else {
        setActionNotice('تم تفعيل صلاحيات المعلمة بنجاح: يمكنك الآن حذف الطالبات أو نقلهن بين الفصول.');
      }
    } catch {
      setActionError('تم إلغاء تسجيل الدخول بحساب Google أو تعذّر فتح النافذة.');
    }
  };

  const handleGoogleSignOut = async () => {
    await signOut(auth);
    setActionNotice('تم تسجيل الخروج من حساب الإدارة.');
  };

  const ensureAdmin = (): boolean => {
    if (!isVerifiedAdmin) {
      setActionError(
        'لحماية بيانات الطالبات، يرجى أولًا الضغط على زر "تسجيل دخول المعلمة بحساب Google" أعلى اللوحة لتفعيل الحذف ونقل الفصول.'
      );
      return false;
    }
    return true;
  };

  const handleTransfer = async (session: SessionDoc, newClass: ClassId) => {
    if (newClass === session.classId) return;
    if (!ensureAdmin()) return;
    setBusyId(session.id);
    setActionError(null);
    setActionNotice(null);
    try {
      await transferStudentClass(session.id, newClass);
      setActionNotice(`تم نقل الطالبة (${session.studentName}) إلى الفصل ${newClass} بنجاح.`);
    } catch {
      setActionError('تعذّر نقل الطالبة إلى الفصل الجديد.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDeleteStudent = async () => {
    if (!deleteTarget) return;
    if (!ensureAdmin()) {
      setDeleteTarget(null);
      return;
    }
    setBusyId(deleteTarget.id);
    setActionError(null);
    setActionNotice(null);
    try {
      await deleteStudentWithAnswers(deleteTarget.id);
      setActionNotice(`تم حذف الطالبة (${deleteTarget.studentName}) مع جميع إجاباتها بنجاح.`);
    } catch {
      setActionError('تعذّر حذف سجل الطالبة. تأكدي من تسجيل الدخول بحساب المعلمة المعتمد.');
    } finally {
      setBusyId(null);
      setDeleteTarget(null);
    }
  };

  const handleConfirmCleanupDuplicates = async () => {
    if (!ensureAdmin()) {
      setCleanupDialogOpen(false);
      return;
    }
    const idsToDelete = duplicates.flatMap((g) =>
      g.sessions.filter((s) => s.id !== g.keepId).map((s) => s.id)
    );
    if (idsToDelete.length === 0) {
      setCleanupDialogOpen(false);
      return;
    }
    setBusyId('duplicates');
    setActionError(null);
    setActionNotice(null);
    try {
      await deleteMultipleStudents(idsToDelete);
      setActionNotice(
        `تم حذف ${idsToDelete.length} من الأسماء المكررة مع الاحتفاظ بأفضل محاولة لكل طالبة/مجموعة.`
      );
    } catch {
      setActionError('تعذّر حذف جميع السجلات المكررة.');
    } finally {
      setBusyId(null);
      setCleanupDialogOpen(false);
    }
  };

  if (!teacherEntered) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <p className="text-xs font-medium text-teal-800 mb-1.5">
            {SCHOOL_NAME} · {SUBJECT_NAME}
          </p>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 mb-2">
            بوابة المعلمة
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            أدخلي اسمك واختاري الفصل الدراسي لمتابعة مراحل تقدم الطالبات، الإجابات، ولوحة
            الصدارة.
          </p>

          <form onSubmit={handleTeacherEnter} className="space-y-5">
            <div>
              <label
                htmlFor="teacher-name-input"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                اسم المعلمة
              </label>
              <input
                id="teacher-name-input"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="أسماء قيسي"
                className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="teacher-class-select"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                اختيار الفصل
              </label>
              <select
                id="teacher-class-select"
                value={classInput}
                onChange={(e) => setClassInput(e.target.value as ClassId | 'all')}
                className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white cursor-pointer"
              >
                <option value="all">جميع الفصول (3م / أ - 3م / ب - 3م / ج)</option>
                {CLASS_LIST.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {loginError && (
              <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              دخول لوحة المعلمة
              <ArrowLeft className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
        <div>
          <p className="text-xs font-medium text-teal-800 mb-1">
            {SCHOOL_NAME} · معلمة {SUBJECT_NAME}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            لوحة المعلمة: {teacherName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isVerifiedAdmin ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <span>صلاحيات الإدارة مفعّلة</span>
              <button
                type="button"
                onClick={handleGoogleSignOut}
                className="text-emerald-700 hover:text-emerald-950 mr-1 underline cursor-pointer"
              >
                خروج
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              تسجيل دخول المعلمة (Google) للحذف والنقل
            </button>
          )}

          <button
            type="button"
            onClick={onExitTeacher}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            تغيير الفصل / الاسم
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500 mb-1">الطالبات / المجموعات</div>
          <div className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
            {sessions.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500 mb-1">الرحلات المكتملة والمقفلة</div>
          <div className="font-display text-2xl font-extrabold text-emerald-700 tabular-nums">
            {completedCount}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500 mb-1">متوسط الإتقان</div>
          <div className="font-display text-2xl font-extrabold text-teal-800 tabular-nums">
            {avgScore}%
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500 mb-1">الأسماء المكررة</div>
          <div className="font-display text-2xl font-extrabold text-amber-700 tabular-nums">
            {totalDuplicateExtras}
          </div>
        </div>
      </div>

      {/* Notifications */}
      {(error || actionError) && (
        <div className="mb-5 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          {actionError || error}
        </div>
      )}
      {actionNotice && (
        <div className="mb-5 flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Toolbar: Class filter + Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('students')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'students' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            تقدم الطالبات والإجابات
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('leaderboard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'leaderboard' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" />
            لوحة الصدارة
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('duplicates')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'duplicates' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CopyCheck className="w-4 h-4" />
            المجموعات المكررة ({totalDuplicateExtras})
          </button>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <button
            type="button"
            onClick={() => onChangeClassFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              classFilter === 'all' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            الكل
          </button>
          {CLASS_LIST.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => onChangeClassFilter(cls)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                classFilter === cls ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'students' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث باسم الطالبة أو المجموعة..."
                className="w-full pr-10 pl-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
              />
            </div>

            {totalDuplicateExtras > 0 && (
              <button
                type="button"
                onClick={() => setCleanupDialogOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                حذف جميع المكرر ({totalDuplicateExtras})
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-slate-500">جاري تحميل البيانات...</div>
          ) : filteredStudents.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">
              لا توجد بيانات مطابقة لهذا الفصل أو البحث.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="py-3.5 px-4">الطالبة / المجموعة</th>
                    <th className="py-3.5 px-4">الفصل (نقل)</th>
                    <th className="py-3.5 px-4">مراحل التقدم</th>
                    <th className="py-3.5 px-4">الدرجة</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    <th className="py-3.5 px-4">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((s) => {
                    const pct = Math.round((s.completedStagesCount / TOTAL_STAGES_COUNT) * 100);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-slate-900">
                          {s.studentName}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`نقل ${s.studentName} إلى فصل آخر`}
                            value={s.classId}
                            disabled={busyId === s.id}
                            onChange={(e) => handleTransfer(s, e.target.value as ClassId)}
                            className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer disabled:opacity-50"
                          >
                            {CLASS_LIST.map((cls) => (
                              <option key={cls} value={cls}>
                                {cls}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 min-w-[140px]">
                          <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums mb-1">
                            <span>
                              {s.completedStagesCount} / {TOTAL_STAGES_COUNT}
                            </span>
                            <span>{pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-teal-700 rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="py-3.5 px-4 tabular-nums">
                          <span className="font-bold text-slate-900">
                            {s.totalCorrect} / {TOTAL_QUESTIONS_COUNT}
                          </span>
                          <span className="text-xs text-teal-800 font-semibold mr-1.5">
                            ({s.scorePercent}%)
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${
                              s.isCompleted ? 'text-emerald-700' : 'text-slate-600'
                            }`}
                          >
                            {s.isCompleted ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                مكتملة ومقفلة
                              </>
                            ) : (
                              <>
                                <Clock className="w-3.5 h-3.5" />
                                قيد الإنجاز
                              </>
                            )}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onViewAnswers(s)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              الإجابات
                            </button>
                            <button
                              type="button"
                              onClick={() => onPrintCertificate(s)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
                            >
                              <Award className="w-3.5 h-3.5" />
                              شهادة
                            </button>
                            <button
                              type="button"
                              disabled={busyId === s.id}
                              onClick={() => setDeleteTarget(s)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <LeaderboardView
          sessions={sessions}
          classFilter={classFilter}
          loading={loading}
          error={null}
          embedded
          onChangeClassFilter={onChangeClassFilter}
          onPrintCertificate={onPrintCertificate}
        />
      )}

      {activeTab === 'duplicates' && (
        <div className="space-y-4">
          {duplicates.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
              <p className="font-display text-lg font-bold text-slate-900 mb-1">
                لا توجد أسماء مجموعات أو طالبات مكررة
              </p>
              <p className="text-sm text-slate-500">جميع الأسماء المسجلة في هذا النطاق فريدة.</p>
            </div>
          ) : (
            <>
              <div className="bg-white border border-amber-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    تم اكتشاف {duplicates.length} مجموعة أسماء مكررة ({totalDuplicateExtras} سجل
                    زائد)
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    يحتفظ الحذف التلقائي بأعلى محاولة من حيث الإجابات الصحيحة والمراحل المكتملة.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busyId === 'duplicates'}
                  onClick={() => setCleanupDialogOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Trash2 className="w-4 h-4" />
                  حذف المكررات الزائدة
                </button>
              </div>

              {duplicates.map((group) => (
                <div
                  key={group.key}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      {group.displayName} · {group.classId}
                    </h4>
                    <span className="text-xs text-amber-700 font-semibold tabular-nums">
                      {group.sessions.length} سجلات متطابقة
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {group.sessions.map((s) => {
                      const isBest = s.id === group.keepId;
                      return (
                        <div
                          key={s.id}
                          className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-slate-900">{s.studentName}</span>
                            <span className="text-xs text-slate-500 mr-3 tabular-nums">
                              {s.completedStagesCount}/{TOTAL_STAGES_COUNT} مراحل ·{' '}
                              {s.totalCorrect}/{TOTAL_QUESTIONS_COUNT} ({s.scorePercent}%)
                            </span>
                            {isBest && (
                              <span className="text-xs font-semibold text-emerald-700 mr-2">
                                (الأفضل — يُحتفظ به)
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            disabled={busyId === s.id}
                            onClick={() => setDeleteTarget(s)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            حذف هذا السجل
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* Confirm Delete Single Student */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="حذف الطالبة وجميع إجاباتها"
        description={
          deleteTarget
            ? `هل أنتِ متأكدة من حذف الطالبة/المجموعة (${deleteTarget.studentName}) من فصل ${deleteTarget.classId} مع جميع إجاباتها نهائيًا؟ لا يمكن التراجع عن هذا الإجراء.`
            : ''
        }
        confirmLabel="نعم، حذف نهائي"
        busy={Boolean(busyId)}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDeleteStudent}
      />

      {/* Confirm Cleanup Duplicates */}
      <ConfirmDialog
        open={cleanupDialogOpen}
        title="حذف أسماء المجموعات المكررة"
        description={`سيتم حذف ${totalDuplicateExtras} سجل مكرر مع جميع إجاباتها، والاحتفاظ بأعلى نتيجة لكل اسم مكرر داخل فصله.`}
        confirmLabel="حذف المكرر الآن"
        busy={busyId === 'duplicates'}
        onCancel={() => setCleanupDialogOpen(false)}
        onConfirm={handleConfirmCleanupDuplicates}
      />
    </div>
  );
}
