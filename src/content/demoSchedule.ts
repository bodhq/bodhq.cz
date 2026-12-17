export type Group = 0 | 1;
export type Cell = { at: number; group: Group };
type Lesson = { code: string; teacher: string; room: string };
export type Day = [Lesson | null, Lesson | null][];

export const groups = [0, 1] as const;
export const times = [
  ["8:00", "8:45"],
  ["8:55", "9:40"],
  ["10:00", "10:45"],
  ["10:55", "11:40"],
  ["11:50", "12:35"],
  ["12:45", "13:30"],
  ["13:40", "14:25"],
  ["14:35", "15:20"],
];

function pair(code: string, a: string, roomA: string, b: string, roomB: string): Day[number] {
  return [
    { code, teacher: a, room: roomA },
    { code, teacher: b, room: roomB },
  ];
}

export const initialDay: Day = [
  pair("ČJ", "Novotná", "CHE02", "Dvořák", "CHE01"),
  pair("CH", "Pokorná", "CHE02", "Marek", "CHE01"),
  pair("MAT", "Kučerová", "CHE02", "Veselý", "CHE01"),
  pair("CJV", "Fialová", "LAN01", "Doležal", "LAN02"),
  [null, null],
  pair("ANJ", "Králová", "LAN01", "Beneš", "LAN02"),
  pair("TZO", "Bartoš", "DRA01", "Jelínková", "DRA02"),
  [null, null],
];

// ve fiktivni skole maji nekteri ucitele a ucebny vyuku i v dalsich tridach
const bookings = [
  { period: 2, teacher: "Novotná", classroom: "2.LA" },
  { period: 4, teacher: "Veselý", classroom: "1.LB" },
  { period: 5, room: "DRA02", classroom: "3.LA" },
  { period: 3, room: "LAN01", classroom: "2.LB" },
  { period: 7, teacher: "Beneš", classroom: "2.LA" },
  { period: 8, teacher: "Pokorná", classroom: "1.LB" },
];

function conflict(lesson: Lesson | null, at: number) {
  if (!lesson) return;
  for (const booking of bookings) {
    if (booking.period !== at + 1) continue;
    if (booking.teacher === lesson.teacher)
      return `${lesson.teacher} už ${at + 1}. hodinu učí ve třídě ${booking.classroom}.`;
    if (booking.room === lesson.room)
      return `Učebnu ${lesson.room} má ${at + 1}. hodinu třída ${booking.classroom}.`;
  }
}

export function preview(day: Day, from: Cell, to: number, paired: boolean) {
  const next = day.map((row): Day[number] => [...row]);
  let swap = false;
  for (const group of paired ? groups : [from.group]) {
    const source = day[from.at][group];
    const target = day[to][group];
    const problem = conflict(source, to) ?? conflict(target, from.at);
    if (problem) return { error: problem };
    next[to][group] = source;
    next[from.at][group] = target;
    if (target) swap = true;
  }
  return { next, swap };
}

export function stats(day: Day, group: Group) {
  const occupied = day.map((row) => Boolean(row[group]));
  const first = occupied.indexOf(true);
  const last = occupied.lastIndexOf(true);
  const gaps = occupied.flatMap((busy, i) => (!busy && first < i && i < last ? [i] : []));
  return { gaps, first: times[first][0], last: times[last][1] };
}

// stejna kontrola jako pri rucnim presunu, vcetne obsazenosti obou skupin
function buildDemo() {
  const gap = stats(initialDay, 0).gaps[0];
  const last = initialDay.findLastIndex(([lesson]) => Boolean(lesson));
  const blocked = preview(initialDay, { at: last, group: 0 }, gap, true);
  const first = preview(initialDay, { at: gap + 1, group: 0 }, gap, true);
  if (!blocked.error || !first.next) return;
  const second = preview(first.next, { at: last, group: 0 }, gap + 1, true);
  if (!second.next) return;

  return {
    days: [initialDay, first.next, second.next],
    gap,
    last,
    conflict: blocked.error,
    blockedGroup: groups.find(
      (group) => preview(initialDay, { at: last, group }, gap, false).error,
    ),
  };
}

export const demo = buildDemo();
