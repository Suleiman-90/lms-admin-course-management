import type { Lesson } from "@/components/course/LessonExercise";

// Base URL is read from the environment variable.
// In development this falls back to the .NET API running on localhost:5268.
// Set NEXT_PUBLIC_API_URL in .env.local to override (e.g. in staging/prod).
const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5268";

/**
 * Fetches the lesson list for a given course from the CourseService API.
 *
 * Endpoint:  GET /api/courses/{courseId}/lessons
 * Returns:   Lesson[]  (mapped directly from LessonDto on the backend)
 *
 * Throws an Error if the network request fails or the server returns a
 * non-OK status — let the caller decide how to handle it.
 */
export async function getLessonsByCourseId(courseId: number): Promise<Lesson[]> {
  const url = `${API_BASE}/api/courses/${courseId}/lessons`;

  const res = await fetch(url, {
    // next.js cache tag so the page can be revalidated later if needed
    next: { tags: [`course-${courseId}-lessons`] },
  });

  if (!res.ok) {
    throw new Error(
      `getLessonsByCourseId(${courseId}) failed — HTTP ${res.status}`
    );
  }

  return res.json() as Promise<Lesson[]>;
}
