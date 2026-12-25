import type { Timestamp } from 'firebase/firestore';

export type ClassId = '3م / أ' | '3م / ب' | '3م / ج';

export const CLASS_LIST: ClassId[] = ['3م / أ', '3م / ب', '3م / ج'];

export const TEACHER_DEFAULT_NAME = 'أسماء قيسي';
export const SCHOOL_NAME = 'متوسطة ديجمة';
export const SUBJECT_NAME = 'المهارات الرقمية';
export const ADMIN_EMAIL = 'asab333asab@gmail.com';
export const TOTAL_QUESTIONS_COUNT = 94;
export const TOTAL_STAGES_COUNT = 12;

export type QuestionKind = 'true_false' | 'python_trace' | 'tkinter_fill' | 'mcq_list';

export interface TrueFalseItem {
  id: string;
  number: number;
  statement: string;
  correctAnswer: 'true' | 'false';
  explanation: string;
}

export interface PythonTraceStep {
  id: string;
  number: number;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface TkinterBlank {
  id: string;
  number: number;
  label: string;
  placeholder: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface McqListItem {
  id: string;
  number: number;
  code: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StageDefinition {
  id: number;
  title: string;
  shortTitle: string;
  unitLabel: string;
  pageNumber: number;
  kind: QuestionKind;
  instructions: string;
  itemCount: number;
  codeSnippet?: string;
  trueFalseItems?: TrueFalseItem[];
  traceSteps?: PythonTraceStep[];
  tkinterBlanks?: TkinterBlank[];
  mcqItems?: McqListItem[];
}

export interface StageSubmissionDoc {
  stageId: number;
  answers: Record<string, string>;
  correctCount: number;
  totalCount: number;
  updatedAt?: Timestamp | null;
}

export interface SessionDoc {
  id: string;
  studentName: string;
  normalizedName: string;
  classId: ClassId;
  currentStage: number;
  completedStageIds: number[];
  completedStagesCount: number;
  totalCorrect: number;
  totalQuestions: number;
  scorePercent: number;
  isCompleted: boolean;
  completedAt?: Timestamp | null;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type AppView = 'landing' | 'journey' | 'stage' | 'leaderboard' | 'teacher';

export interface TeacherFilterState {
  teacherName: string;
  selectedClass: ClassId | 'all';
}

export interface DuplicateGroup {
  key: string;
  displayName: string;
  classId: ClassId;
  sessions: SessionDoc[];
  keepId: string;
}
