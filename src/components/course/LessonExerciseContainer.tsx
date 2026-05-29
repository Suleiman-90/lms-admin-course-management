"use client";

// LessonExerciseContainer
// ─────────────────────────────────────────────────────────────────────────────
// Client component that:
//   1. Fetches lessons from the CourseService API on mount
//   2. Shows a loading skeleton while the request is in flight
//   3. Shows an inline error state if the request fails
//   4. Passes the resolved data into the presentational <LessonExercise />
//
// Usage:
//   <LessonExerciseContainer courseId={1} />
//   <LessonExerciseContainer courseId={courseId} onSeeAll={() => router.push('/lessons')} />

import { useEffect, useState } from "react";
import LessonExercise, { type Lesson } from "./LessonExercise";
import { getLessonsByCourseId } from "@/services/lessonService";

type Props = {
  courseId: number;
  onSeeAll?: () => void;
};

type FetchState = "loading" | "success" | "error";

const LessonExerciseContainer = ({ courseId, onSeeAll }: Props) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [state, setState] = useState<FetchState>("loading");

  useEffect(() => {
    setState("loading");

    getLessonsByCourseId(courseId)
      .then((data) => {
        setLessons(data);
        setState("success");
      })
      .catch((err) => {
        console.error(err);
        setState("error");
      });
  }, [courseId]);

  // ── Loading skeleton ───────────────────────────────────────────────────────
  if (state === "loading") {
    return (
      <div className="le-card" aria-busy="true" aria-label="Loading lessons">
        <div className="le-header">
          <div className="le-skeleton le-skeleton--title" />
          <div className="le-skeleton le-skeleton--link" />
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="le-skeleton-row">
            <div className="le-skeleton le-skeleton--circle" />
            <div className="le-skeleton-row-text">
              <div className="le-skeleton le-skeleton--line-lg" />
              <div className="le-skeleton le-skeleton--line-sm" />
            </div>
            <div className="le-skeleton le-skeleton--circle-sm" />
          </div>
        ))}
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────────────────────────
  if (state === "error") {
    return (
      <div className="le-card le-error-state">
        <p className="le-error-message">
          Could not load lessons. Please check that the CourseService API is
          running on{" "}
          <code>{process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5268"}</code>.
        </p>
        <button
          className="le-retry-btn"
          onClick={() => setState("loading")}
        >
          Retry
        </button>
      </div>
    );
  }

  // ── Success ────────────────────────────────────────────────────────────────
  return <LessonExercise lessons={lessons} onSeeAll={onSeeAll} />;
};

export default LessonExerciseContainer;
