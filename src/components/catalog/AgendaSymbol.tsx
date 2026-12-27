import {
  BookOpen, CalendarCheck, CalendarDays, ClipboardList, DoorOpen,
  GraduationCap, MessageSquare, NotebookPen,
} from "lucide-react";
import type { AgendaId } from "@/content/site";
import { BrandName } from "../BrandName";

const symbols = {
  school: GraduationCap,
  rooms: DoorOpen,
  timetable: CalendarDays,
  assignments: NotebookPen,
  communication: MessageSquare,
  grading: GraduationCap,
  calendar: CalendarDays,
  forms: ClipboardList,
  reservations: CalendarCheck,
  classbook: BookOpen,
};

export function AgendaSymbol({ name }: { name: AgendaId }) {
  if (name === "core") return <BrandName />;
  const Icon = symbols[name];
  return <Icon aria-hidden="true" />;
}
