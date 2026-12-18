export const links = {
  docs: "https://docs.bodhq.cz",
  github: "https://github.com/bodhq/bod",
  discord: "https://discord.gg/EVzeUAKp7c",
  instagram: "https://www.instagram.com/bod_hq/",
  tiktok: "https://www.tiktok.com/@bod_hq",
};

export const agendas = [
  {
    id: "school",
    name: "Škola",
    description: "Založte třídy, rozdělte žáky do skupin a připravte nový školní rok.",
    guide: "getting-started/school-setup",
  },
  {
    id: "rooms",
    name: "Prostory",
    description: "Najděte volnou učebnu podle času výuky, typu místnosti a počtu žáků.",
    guide: "guides/rooms",
  },
  {
    id: "timetable",
    name: "Rozvrh",
    description: "Nechte si sestavit rozvrh, dolaďte hodiny ručně a ověřte kolize.",
    guide: "guides/planning",
  },
  {
    id: "classbook",
    name: "Třídnice",
    description: "Zapište téma hodiny a docházku. Třídní učitel pak vyřídí omluvenky.",
    guide: "guides/journal",
  },
  {
    id: "core",
    name: "Jádro",
    description: "Nastavte, co žáci, rodiče a učitelé uvidí pod svým školním účtem.",
    guide: "getting-started/introduction",
  },
] as const;

export type AgendaId = (typeof agendas)[number]["id"];

export const requirements: Record<AgendaId, AgendaId[]> = {
  core: [],
  school: ["core"],
  rooms: ["core", "school"],
  timetable: ["core", "school", "rooms"],
  classbook: ["core", "school", "rooms", "timetable"],
};

export const setupCommands = [
  ["git", " clone ", links.github],
  ["cd", " bod"],
  ["pnpm", " install", " --frozen-lockfile"],
  ["pnpm", " dev:setup"],
  ["cp", " -n .env.example .env"],
  ["pnpm", " db:dev"],
  ["pnpm", " dev"],
] as const;
