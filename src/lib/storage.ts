const ACTIVE_SESSION_KEY = 'digital_skills_active_session_id';
const TEACHER_NAME_KEY = 'digital_skills_teacher_name';

export function getSavedSessionId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_SESSION_KEY);
  } catch {
    return null;
  }
}

export function setSavedSessionId(sessionId: string): void {
  try {
    localStorage.setItem(ACTIVE_SESSION_KEY, sessionId);
  } catch {
    // ignore storage errors
  }
}

export function clearSavedSessionId(): void {
  try {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export function getSavedTeacherName(): string {
  try {
    return localStorage.getItem(TEACHER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function setSavedTeacherName(name: string): void {
  try {
    localStorage.setItem(TEACHER_NAME_KEY, name);
  } catch {
    // ignore storage errors
  }
}
