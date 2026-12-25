import type { AgendaId } from "@/content/site";
import { BrandName } from "../BrandName";

const symbols = {
  school: (
    <path d="M3 21h18M5 21V8l7-5 7 5v13M10 21v-6h4v6M12 8a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 1 0 12 8Z" />
  ),
  rooms: (
    <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm6 0v5m0 5v8m0-8h4m4 0h3" />
  ),
  timetable: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4m8-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 17.5h1m3 0h1" />
    </>
  ),
  assignments: (
    <path d="M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6" />
  ),
  communication: (
    <path d="M8 18H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3zM8 9h8m-8 4h5" />
  ),
  grading: (
    <path d="M4 20h16M8 8l4-3v11m-3 0h6m2-11h4m-2-2v4" />
  ),
  calendar: (
    <path d="M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M9 15l2 2 4-4" />
  ),
  forms: (
    <path d="M5 3h14v18H5zM8 8l1 1 2-2m2 1h3m-8 5h8m-8 4h5" />
  ),
  reservations: (
    <path d="M11 20H4V5h16v6M8 3v4m8-4v4M4 10h16m2 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5-3v3l2 1" />
  ),
  classbook: (
    <path d="M12 6c-2-2-6-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V5c-4-1-8-1-10 1Zm0 0v14M6 9h2m-2 4h2m8-4h2m-2 4h2" />
  ),
};

export function AgendaSymbol({ name }: { name: AgendaId }) {
  if (name === "core") return <BrandName />;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {symbols[name]}
    </svg>
  );
}
