import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { CertificateModal } from './components/CertificateModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { JourneyMap } from './components/JourneyMap';
import { LandingView } from './components/LandingView';
import { LeaderboardView } from './components/LeaderboardView';
import { StagePlayer } from './components/StagePlayer';
import { StudentAnswersModal } from './components/StudentAnswersModal';
import { TeacherPortal } from './components/TeacherPortal';
import { getStageById, STAGES } from './data/questions';
import {
  completeJourney,
  createStudentSession,
  fetchStageSubmissions,
  getStudentSession,
  saveStageSubmission,
  subscribeClassSessions,
} from './lib/db';
import { auth } from './lib/firebase';
import {
  clearSavedSessionId,
  getSavedSessionId,
  getSavedTeacherName,
  setSavedSessionId,
  setSavedTeacherName,
} from './lib/storage';
import {
  AppView,
  ClassId,
  SCHOOL_NAME,
  SessionDoc,
  StageSubmissionDoc,
  SUBJECT_NAME,
  TEACHER_DEFAULT_NAME,
  TOTAL_QUESTIONS_COUNT,
} from './types/game';

function AppShell() {
  const [view, setView] = useState<AppView>('landing');

  // Student session state
  const [activeSession, setActiveSession] = useState<SessionDoc | null>(null);
  const [submissions, setSubmissions] = useState<Record<number, StageSubmissionDoc>>({});
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [creatingSession, setCreatingSession] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [savingStage, setSavingStage] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);

  // Live class sessions for leaderboard & teacher dashboard
  const [classFilter, setClassFilter] = useState<ClassId | 'all'>('all');
  const [classSessions, setClassSessions] = useState<SessionDoc[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  // Teacher state
  const [teacherUser, setTeacherUser] = useState<User | null>(null);
  const [teacherEntered, setTeacherEntered] = useState(false);
  const [teacherName, setTeacherName] = useState<string>(
    () => getSavedTeacherName() || TEACHER_DEFAULT_NAME
  );

  // Modals
  const [answersModalSession, setAnswersModalSession] = useState<SessionDoc | null>(null);
  const [certificateSession, setCertificateSession] = useState<SessionDoc | null>(null);

  // Auth listener
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setTeacherUser(user);
    });
  }, []);

  // Resume saved student session on mount
  useEffect(() => {
    const savedId = getSavedSessionId();
    if (!savedId) return;
    let active = true;
    (async () => {
      try {
        const s = await getStudentSession(savedId);
        if (!active) return;
        if (s) {
          setActiveSession(s);
          setActiveStageId(s.currentStage || 1);
          const subs = await fetchStageSubmissions(s.id);
          if (active) setSubmissions(subs);
        } else {
          clearSavedSessionId();
        }
      } catch {
        // Ignore resume failure so student can start fresh cleanly
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Real-time Firestore listener for leaderboard & teacher portal
  useEffect(() => {
    if (view !== 'leaderboard' && view !== 'teacher') return;
    setLoadingList(true);
    setListError(null);
    const unsub = subscribeClassSessions(
      classFilter,
      (list) => {
        setClassSessions(list);
        setLoadingList(false);
      },
      () => {
        setListError('تعذّر تحميل بيانات الطالبات حاليًا. يرجى المحاولة بعد قليل.');
        setLoadingList(false);
      }
    );
    return unsub;
  }, [view, classFilter]);

  const handleStartNewStudent = async (name: string, classId: ClassId) => {
    setCreatingSession(true);
    setSessionError(null);
    try {
      const created = await createStudentSession(name, classId);
      setSavedSessionId(created.id);
      setActiveSession(created);
      setSubmissions({});
      setActiveStageId(1);
      setView('journey');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSessionError('تعذّر إنشاء الجلسة. تحققي من اتصال الإنترنت وحاولي مرة أخرى.');
    } finally {
      setCreatingSession(false);
    }
  };

  const handleSignOutStudent = () => {
    clearSavedSessionId();
    setActiveSession(null);
    setSubmissions({});
    setActiveStageId(1);
  };

  const handleSaveStage = async (
    answers: Record<string, string>,
    correctCount: number,
    totalCount: number,
    goNext: boolean
  ) => {
    if (!activeSession || activeSession.isCompleted) return;
    setSavingStage(true);
    try {
      const nextStage = Math.min(activeStageId + 1, STAGES.length);
      const result = await saveStageSubmission({
        sessionId: activeSession.id,
        stageId: activeStageId,
        answers,
        correctCount,
        totalCount,
        allSubmissions: submissions,
        nextStage,
      });

      setSubmissions((prev) => ({
        ...prev,
        [activeStageId]: { stageId: activeStageId, answers, correctCount, totalCount },
      }));

      setActiveSession((prev) =>
        prev
          ? {
              ...prev,
              currentStage: nextStage,
              completedStageIds: result.completedStageIds,
              completedStagesCount: result.completedStagesCount,
              totalCorrect: result.totalCorrect,
              totalQuestions: TOTAL_QUESTIONS_COUNT,
              scorePercent: result.scorePercent,
            }
          : prev
      );

      if (goNext) {
        if (activeStageId < STAGES.length) {
          setActiveStageId(activeStageId + 1);
        } else {
          setView('journey');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setSessionError('تعذّر حفظ المرحلة. إذا تم اعتماد الرحلة مسبقًا فلا يمكن التعديل.');
    } finally {
      setSavingStage(false);
    }
  };

  const handleCompleteJourney = async () => {
    if (!activeSession || activeSession.isCompleted) return;
    setCompleting(true);
    try {
      await completeJourney(activeSession.id);
      const lockedSession: SessionDoc = { ...activeSession, isCompleted: true };
      setActiveSession(lockedSession);
      setCompleteDialogOpen(false);
      setCertificateSession(lockedSession);
    } catch {
      setSessionError('تعذّر اعتماد إنهاء الرحلة. يرجى المحاولة مرة أخرى.');
    } finally {
      setCompleting(false);
    }
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentStage = getStageById(activeStageId) || STAGES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]">
      <Header
        currentView={view}
        activeSession={activeSession}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {view === 'landing' && (
          <LandingView
            activeSession={activeSession}
            creating={creatingSession}
            error={sessionError}
            onStartNew={handleStartNewStudent}
            onResumeActive={() => handleNavigate('journey')}
            onOpenCertificate={() => activeSession && setCertificateSession(activeSession)}
            onSignOutStudent={handleSignOutStudent}
            onOpenLeaderboard={() => handleNavigate('leaderboard')}
            onOpenTeacher={() => handleNavigate('teacher')}
          />
        )}

        {view === 'journey' && activeSession && (
          <JourneyMap
            session={activeSession}
            submissions={submissions}
            completing={completing}
            onSelectStage={(stageId) => {
              setActiveStageId(stageId);
              setView('stage');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRequestComplete={() => setCompleteDialogOpen(true)}
            onOpenCertificate={() => setCertificateSession(activeSession)}
            onOpenLeaderboard={() => handleNavigate('leaderboard')}
          />
        )}

        {view === 'stage' && activeSession && (
          <StagePlayer
            stage={currentStage}
            initialAnswers={submissions[currentStage.id]?.answers || {}}
            isLocked={activeSession.isCompleted}
            saving={savingStage}
            onBackToJourney={() => handleNavigate('journey')}
            onSaveStage={handleSaveStage}
            onSelectStage={(stageId) => {
              setActiveStageId(stageId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'leaderboard' && (
          <LeaderboardView
            sessions={classSessions}
            classFilter={classFilter}
            loading={loadingList}
            error={listError}
            onChangeClassFilter={setClassFilter}
          />
        )}

        {view === 'teacher' && (
          <TeacherPortal
            sessions={classSessions}
            classFilter={classFilter}
            loading={loadingList}
            error={listError}
            teacherUser={teacherUser}
            teacherName={teacherName}
            teacherEntered={teacherEntered}
            onEnterTeacher={(name, cls) => {
              setTeacherName(name);
              setSavedTeacherName(name);
              setClassFilter(cls);
              setTeacherEntered(true);
            }}
            onExitTeacher={() => setTeacherEntered(false)}
            onChangeClassFilter={setClassFilter}
            onViewAnswers={(s) => setAnswersModalSession(s)}
            onPrintCertificate={(s) => setCertificateSession(s)}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 px-4 sm:px-6 text-center text-xs sm:text-sm text-slate-600 no-print">
        إعداد معلمة {SUBJECT_NAME} ب{SCHOOL_NAME} /{' '}
        <strong className="font-semibold text-slate-900">{TEACHER_DEFAULT_NAME}</strong>
      </footer>

      {/* Confirm Journey Completion & Permanent Lock */}
      <ConfirmDialog
        open={completeDialogOpen}
        title="اعتماد إنهاء الرحلة وإغلاق الإجابات"
        description="بعد اعتماد إنهاء الرحلة سيتم تثبيت درجتك وإغلاق الإجابات نهائيًا بحيث لا يمكنك تعديلها، وستتمكنين من استعراض وطباعة شهادة الإنجاز باسمك."
        confirmLabel="اعتماد وإصدار الشهادة"
        tone="primary"
        busy={completing}
        onCancel={() => setCompleteDialogOpen(false)}
        onConfirm={handleCompleteJourney}
      />

      {/* Teacher Student Answers Modal */}
      <StudentAnswersModal
        session={answersModalSession}
        onClose={() => setAnswersModalSession(null)}
        onPrintCertificate={(s) => {
          setAnswersModalSession(null);
          setCertificateSession(s);
        }}
      />

      {/* Printable Certificate Modal */}
      <CertificateModal
        session={certificateSession}
        onClose={() => setCertificateSession(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
