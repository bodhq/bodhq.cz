import catalog from "./catalog.json";

export const links = {
  registry: "https://registry.bodhq.cz",
  docs: "https://docs.bodhq.cz",
  github: "https://github.com/bodhq/bod",
  discord: "https://discord.gg/EVzeUAKp7c",
  instagram: "https://www.instagram.com/bod_hq/",
  tiktok: "https://www.tiktok.com/@bod_hq",
};

export type AgendaId = keyof typeof catalog.requirements;

type AgendaContent = {
  name: string;
  description: string;
  guide?: string;
};

export const agendaContent: Record<AgendaId, AgendaContent> = {
  school: {
    name: "Škola",
    description: "Založte třídy, rozdělte žáky do skupin a připravte nový školní rok.",
    guide: "getting-started/school-setup",
  },
  rooms: {
    name: "Prostory",
    description: "Najděte volnou učebnu podle času výuky, typu místnosti a počtu žáků.",
    guide: "guides/rooms",
  },
  timetable: {
    name: "Rozvrh",
    description: "Škola zadá učitele, skupiny a pravidla. Vygenerovaný návrh může ručně doladit.",
    guide: "guides/planning",
  },
  classbook: {
    name: "Třídnice",
    description: "Učitel zapíše docházku a třídní učitel na stejném místě vyřídí omluvenky.",
    guide: "guides/journal",
  },
  assignments: {
    name: "Úkoly",
    description: "Žák u zadání odevzdá práci a učitel mu tam nechá zpětnou vazbu.",
  },
  communication: {
    name: "Zprávy",
    description: "Třída má společnou konverzaci. Osobní dotaz může žák poslat učiteli soukromě.",
  },
  grading: {
    name: "Známky",
    description: "Učitel zveřejní hodnocení a žák u známky uvidí i její váhu.",
  },
  calendar: {
    name: "Kalendář",
    description: "Školní akce se zobrazí třídám a skupinám, kterých se týkají.",
  },
  forms: {
    name: "Formuláře",
    description: "Žák si odpověď uloží jako koncept. Po odeslání ji učitel najde u správné verze formuláře.",
  },
  reservations: {
    name: "Rezervace",
    description: "Při rezervaci učebny na celé pololetí předem uvidíte, ve kterých termínech už je obsazená.",
  },
  core: {
    name: "Jádro",
    description: "Nastavte, co žáci, rodiče a učitelé uvidí pod svým školním účtem.",
    guide: "getting-started/introduction",
  },
};

export const agendas = (Object.keys(agendaContent) as AgendaId[]).map((id) => ({
  id,
  ...agendaContent[id],
}));

export const requirements: Record<AgendaId, readonly string[]> = catalog.requirements;

export const setupCommands = [
  ["git", " clone ", links.github],
  ["cd", " bod"],
  ["pnpm", " install", " --frozen-lockfile"],
  ["pnpm", " dev:setup"],
  ["cp", " -n .env.example .env"],
  ["pnpm", " db:dev"],
  ["pnpm", " dev"],
] as const;
