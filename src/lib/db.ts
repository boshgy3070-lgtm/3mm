import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { STAGES } from '../data/questions';
import {
  CLASS_LIST,
  ClassId,
  DuplicateGroup,
  SessionDoc,
  StageSubmissionDoc,
  TOTAL_QUESTIONS_COUNT,
} from '../types/game';
import { db, handleFirestoreError, OperationType } from './firebase';

export function normalizeArabicName(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ـ/g, '')
    .toLowerCase();
}

function generateSafeSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `st_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `st_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function mapSessionSnapshot(id: string, data: Record<string, unknown>): SessionDoc {
  return {
    id,
    studentName: String(data.studentName ?? ''),
    normalizedName: String(data.normalizedName ?? ''),
    classId: data.classId as ClassId,
    currentStage: Number(data.currentStage ?? 1),
    completedStageIds: Array.isArray(data.completedStageIds)
      ? data.completedStageIds.map((v) => Number(v))
      : [],
    completedStagesCount: Number(data.completedStagesCount ?? 0),
    totalCorrect: Number(data.totalCorrect ?? 0),
    totalQuestions: Number(data.totalQuestions ?? TOTAL_QUESTIONS_COUNT),
    scorePercent: Number(data.scorePercent ?? 0),
    isCompleted: Boolean(data.isCompleted),
    completedAt: (data.completedAt as Timestamp | null) ?? null,
    createdAt: (data.createdAt as Timestamp | null) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null) ?? null,
  };
}

export async function createStudentSession(
  rawName: string,
  classId: ClassId
): Promise<SessionDoc> {
  const cleanName = rawName.trim().replace(/\s+/g, ' ').slice(0, 80);
  const normalizedName = normalizeArabicName(cleanName).slice(0, 80);
  const sessionId = generateSafeSessionId();
  const path = `sessions/${sessionId}`;

  try {
    await setDoc(doc(db, 'sessions', sessionId), {
      studentName: cleanName,
      normalizedName,
      classId,
      currentStage: 1,
      completedStageIds: [],
      completedStagesCount: 0,
      totalCorrect: 0,
      totalQuestions: TOTAL_QUESTIONS_COUNT,
      scorePercent: 0,
      isCompleted: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const created = await getDoc(doc(db, 'sessions', sessionId));
    if (created.exists()) {
      return mapSessionSnapshot(created.id, created.data() as Record<string, unknown>);
    }

    return {
      id: sessionId,
      studentName: cleanName,
      normalizedName,
      classId,
      currentStage: 1,
      completedStageIds: [],
      completedStagesCount: 0,
      totalCorrect: 0,
      totalQuestions: TOTAL_QUESTIONS_COUNT,
      scorePercent: 0,
      isCompleted: false,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function getStudentSession(sessionId: string): Promise<SessionDoc | null> {
  const path = `sessions/${sessionId}`;
  try {
    const snap = await getDoc(doc(db, 'sessions', sessionId));
    if (!snap.exists()) return null;
    return mapSessionSnapshot(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchStageSubmissions(
  sessionId: string
): Promise<Record<number, StageSubmissionDoc>> {
  const path = `sessions/${sessionId}/stageSubmissions`;
  try {
    const q = query(
      collection(db, 'sessions', sessionId, 'stageSubmissions'),
      where('stageId', '>=', 1),
      where('stageId', '<=', 12),
      limit(20)
    );
    const snap = await getDocs(q);
    const map: Record<number, StageSubmissionDoc> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      const stageId = Number(data.stageId);
      map[stageId] = {
        stageId,
        answers: (data.answers as Record<string, string>) || {},
        correctCount: Number(data.correctCount ?? 0),
        totalCount: Number(data.totalCount ?? 0),
        updatedAt: (data.updatedAt as Timestamp | null) ?? null,
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveStageSubmission(params: {
  sessionId: string;
  stageId: number;
  answers: Record<string, string>;
  correctCount: number;
  totalCount: number;
  allSubmissions: Record<number, StageSubmissionDoc>;
  nextStage: number;
}): Promise<{
  completedStageIds: number[];
  completedStagesCount: number;
  totalCorrect: number;
  scorePercent: number;
}> {
  const { sessionId, stageId, answers, correctCount, totalCount, allSubmissions, nextStage } =
    params;
  const sessionRef = doc(db, 'sessions', sessionId);
  const subRef = doc(db, 'sessions', sessionId, 'stageSubmissions', String(stageId));

  const merged: Record<number, StageSubmissionDoc> = {
    ...allSubmissions,
    [stageId]: { stageId, answers, correctCount, totalCount },
  };

  const completedStageIds = Object.keys(merged)
    .map((k) => Number(k))
    .filter((id) => id >= 1 && id <= 12)
    .sort((a, b) => a - b);

  let totalCorrect = 0;
  for (const id of completedStageIds) {
    totalCorrect += merged[id]?.correctCount ?? 0;
  }
  totalCorrect = Math.min(Math.max(0, totalCorrect), TOTAL_QUESTIONS_COUNT);
  const scorePercent = Math.round((totalCorrect / TOTAL_QUESTIONS_COUNT) * 100);
  const boundedNextStage = Math.min(Math.max(1, nextStage), STAGES.length);

  try {
    const batch = writeBatch(db);
    batch.set(subRef, {
      stageId,
      answers,
      correctCount,
      totalCount,
      updatedAt: serverTimestamp(),
    });
    batch.update(sessionRef, {
      currentStage: boundedNextStage,
      completedStageIds,
      completedStagesCount: completedStageIds.length,
      totalCorrect,
      scorePercent,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();

    return {
      completedStageIds,
      completedStagesCount: completedStageIds.length,
      totalCorrect,
      scorePercent,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `sessions/${sessionId}/stageSubmissions/${stageId}`);
  }
}

export async function completeJourney(sessionId: string): Promise<void> {
  const path = `sessions/${sessionId}`;
  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      isCompleted: true,
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeClassSessions(
  classFilter: ClassId | 'all',
  onData: (sessions: SessionDoc[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'sessions';
  const q =
    classFilter === 'all'
      ? query(
          collection(db, 'sessions'),
          where('classId', 'in', CLASS_LIST),
          limit(200)
        )
      : query(
          collection(db, 'sessions'),
          where('classId', '==', classFilter),
          limit(200)
        );

  return onSnapshot(
    q,
    (snap) => {
      const list: SessionDoc[] = [];
      snap.forEach((docSnap) => {
        list.push(mapSessionSnapshot(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      onData(list);
    },
    (error) => {
      onError(error);
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Error already forwarded to caller callback for UI display
      }
    }
  );
}

export function sortSessionsForLeaderboard(sessions: SessionDoc[]): SessionDoc[] {
  return [...sessions].sort((a, b) => {
    if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
    if (b.completedStagesCount !== a.completedStagesCount) {
      return b.completedStagesCount - a.completedStagesCount;
    }
    if (a.isCompleted !== b.isCompleted) return a.isCompleted ? -1 : 1;
    const aTime = a.completedAt?.toMillis() ?? a.updatedAt?.toMillis() ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.completedAt?.toMillis() ?? b.updatedAt?.toMillis() ?? Number.MAX_SAFE_INTEGER;
    return aTime - bTime;
  });
}

export function findDuplicateGroups(sessions: SessionDoc[]): DuplicateGroup[] {
  const grouped = new Map<string, SessionDoc[]>();
  for (const s of sessions) {
    const key = `${s.classId}::${s.normalizedName}`;
    const arr = grouped.get(key) ?? [];
    arr.push(s);
    grouped.set(key, arr);
  }

  const duplicates: DuplicateGroup[] = [];
  for (const [key, group] of grouped.entries()) {
    if (group.length > 1) {
      const sorted = sortSessionsForLeaderboard(group);
      duplicates.push({
        key,
        displayName: sorted[0].studentName,
        classId: sorted[0].classId,
        sessions: sorted,
        keepId: sorted[0].id,
      });
    }
  }
  return duplicates;
}

export async function transferStudentClass(sessionId: string, newClassId: ClassId): Promise<void> {
  const path = `sessions/${sessionId}`;
  try {
    await updateDoc(doc(db, 'sessions', sessionId), {
      classId: newClassId,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteStudentWithAnswers(sessionId: string): Promise<void> {
  const path = `sessions/${sessionId}`;
  try {
    const subsQuery = query(
      collection(db, 'sessions', sessionId, 'stageSubmissions'),
      where('stageId', '>=', 1),
      where('stageId', '<=', 12),
      limit(20)
    );
    const subsSnap = await getDocs(subsQuery);
    const batch = writeBatch(db);
    subsSnap.forEach((d) => batch.delete(d.ref));
    batch.delete(doc(db, 'sessions', sessionId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteMultipleStudents(sessionIds: string[]): Promise<void> {
  for (const sessionId of sessionIds) {
    await deleteStudentWithAnswers(sessionId);
  }
}

export function formatArabicDate(timestamp?: Timestamp | null): string {
  const date = timestamp ? timestamp.toDate() : new Date();
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
