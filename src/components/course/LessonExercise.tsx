// LessonExercise component
// Usage: <LessonExercise lessons={lessons} onSeeAll={() => router.push('/lessons')} />
// If no props are passed, the component renders with built-in default data.

export type LessonStatus = "active" | "locked" | "completed";

export type Lesson = {
  id: string | number;
  title: string;
  duration: string;
  status: LessonStatus;
};

type LessonExerciseProps = {
  lessons?: Lesson[];
  onSeeAll?: () => void;
};

// ── Default demo data ─────────────────────────────────────────────────────────
const DEFAULT_LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Foundations of Digital Marketing",
    duration: "09:34",
    status: "active",
  },
  {
    id: 2,
    title: "Introduction to Design Thinking",
    duration: "06:47",
    status: "locked",
  },
  {
    id: 3,
    title: "Empathise With User",
    duration: "30:25",
    status: "locked",
  },
  {
    id: 4,
    title: "Define the Problem Statement",
    duration: "26:53",
    status: "locked",
  },
  {
    id: 5,
    title: "Analysing Usability Test Results",
    duration: "13:23",
    status: "locked",
  },
];

// ── Sub-icons ─────────────────────────────────────────────────────────────────

/** Orange filled circle with white play triangle — current/active lesson */
const PlayIconActive = () => (
  <div className="le-play-btn le-play-btn--active" aria-label="Now playing">
    <svg
      width="10"
      height="12"
      viewBox="0 0 10 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1 1L9 6L1 11V1Z" fill="white" />
    </svg>
  </div>
);

/** Light circle with muted play triangle — not yet unlocked */
const PlayIconLocked = () => (
  <div className="le-play-btn le-play-btn--locked" aria-label="Locked">
    <svg
      width="10"
      height="12"
      viewBox="0 0 10 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1 1L9 6L1 11V1Z" fill="currentColor" />
    </svg>
  </div>
);

/** Dark filled circle with white checkmark — completed lesson */
const PlayIconCompleted = () => (
  <div className="le-play-btn le-play-btn--completed" aria-label="Completed">
    <svg
      width="10"
      height="8"
      viewBox="0 0 10 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 4L3.5 6.5L9 1"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/** Dark circle with white checkmark on the right — marks active lesson as done */
const CheckmarkBadge = () => (
  <div className="le-status-badge le-status-badge--check" aria-label="Completed">
    <svg
      width="10"
      height="8"
      viewBox="0 0 10 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 4L3.5 6.5L9 1"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/** Padlock icon — locked lesson */
const LockBadge = () => (
  <div className="le-status-badge le-status-badge--lock" aria-label="Locked">
    <svg
      width="12"
      height="14"
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1"
        y="6"
        width="10"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3.5 6V4.5C3.5 3.12 4.62 2 6 2C7.38 2 8.5 3.12 8.5 4.5V6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="6" cy="9.5" r="1" fill="currentColor" />
    </svg>
  </div>
);

// ── Helpers ───────────────────────────────────────────────────────────────────

function resolvePlayIcon(status: LessonStatus) {
  if (status === "active") return <PlayIconActive />;
  if (status === "completed") return <PlayIconCompleted />;
  return <PlayIconLocked />;
}

function resolveStatusBadge(status: LessonStatus) {
  if (status === "active" || status === "completed") return <CheckmarkBadge />;
  return <LockBadge />;
}

// ── Main component ────────────────────────────────────────────────────────────

const LessonExercise = ({
  lessons = DEFAULT_LESSONS,
  onSeeAll,
}: LessonExerciseProps) => {
  return (
    <div className="le-card">
      {/* Header */}
      <div className="le-header">
        <h3 className="le-title">Lesson Exercise</h3>
        <button className="le-see-all" onClick={onSeeAll}>
          See All
        </button>
      </div>

      {/* Lesson list */}
      <ul className="le-list">
        {lessons.map((lesson) => (
          <li
            key={lesson.id}
            className={`le-item${lesson.status === "active" ? " le-item--active" : ""}`}
          >
            {/* Play button */}
            {resolvePlayIcon(lesson.status)}

            {/* Info */}
            <div className="le-item-info">
              <p className="le-item-title">{lesson.title}</p>
              <span className="le-item-duration">{lesson.duration}</span>
            </div>

            {/* Status badge */}
            {resolveStatusBadge(lesson.status)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LessonExercise;
