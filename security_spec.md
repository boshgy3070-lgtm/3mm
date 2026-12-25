# Security Specification — Digital Skills Interactive Journey

## 1. Data Invariants
1. Every student/group session belongs to one of three valid classrooms: `'3م / أ'`, `'3م / ب'`, `'3م / ج'`.
2. `studentName` and `normalizedName` are bounded between 2 and 80 characters.
3. `completedStageIds` never exceeds 12 entries and `completedStagesCount` is strictly between `0` and `12`.
4. `totalQuestions` is fixed at `94`, `totalCorrect` is bounded `[0, 94]`, and `scorePercent` is bounded `[0, 100]`.
5. **Terminal State Lock**: Once `sessions/{sessionId}.isCompleted == true`, NO client (except verified admin `asab333asab@gmail.com`) can update the session document or write/update any document under `stageSubmissions/{stageId}`.
6. **Admin-Only Destructive & Transfer Operations**: Deleting a student session, deleting duplicate groups, deleting stage submissions, and transferring `classId` between classes are strictly restricted to the verified teacher Google account (`asab333asab@gmail.com` with `email_verified == true`).
7. **Strict Timestamps**: `createdAt`, `updatedAt`, and `completedAt` must equal `request.time`.
8. **No Shadow Fields**: Create operations validate exact allowed keys via `hasAll` + `hasOnly`, and every update validates `affectedKeys().hasOnly(...)`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return `PERMISSION_DENIED`)
1. Shadow field injection on session create (`{ ..., isAdmin: true }`).
2. Invalid class identifier (`{ ..., classId: "4م / د" }`).
3. Oversized student name (> 80 characters) to poison storage.
4. Invalid session ID path containing special characters (`sessions/bad$id!`).
5. Score inflation (`{ totalCorrect: 999, scorePercent: 500 }`).
6. Stage list overflow (`completedStageIds` with 13+ items).
7. Updating answers after terminal completion (`isCompleted == true`).
8. Writing a stage submission after the parent session is marked `isCompleted == true`.
9. Student attempting to transfer their own `classId` after creation without admin auth.
10. Unauthenticated user or non-admin email attempting to `delete` a student session.
11. Spoofed admin email with `email_verified: false` attempting a `delete` or `classId` transfer.
12. Fake client timestamp (`createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`).
