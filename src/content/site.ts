export const links = {
  docs: "https://docs.bodhq.cz",
  github: "https://github.com/bodhq/bod",
  releases: "https://github.com/bodhq/bod/releases",
};

export const agendas = [
  {
    id: "school",
    name: "Škola",
    title: "Třídy, skupiny a školní roky.",
    description:
      "Školní roky, třídy, skupiny, žáci a učitelé. Společný kontext pro navazující agendy.",
    records: ["Školní rok", "Třídy a skupiny", "Žáci a učitelé"],
    dependencies: [],
  },
  {
    id: "rooms",
    name: "Prostory",
    title: "Budovy, podlaží a místnosti.",
    description:
      "Evidence budov, podlaží a místností s prostorovým plánkem. Učebny propojené s výukou.",
    records: ["Budovy a podlaží", "Místnosti", "Prostorový plánek"],
    dependencies: ["Škola"],
  },
  {
    id: "timetable",
    name: "Rozvrh",
    title: "Plánování a přehled výuky.",
    description:
      "Plánování a prohlížení výuky podle tříd, učitelů a učeben. Denní i týdenní pohled nad stejnými daty.",
    records: ["Třída a skupina", "Vyučující", "Učebna", "Čas výuky"],
    dependencies: ["Škola", "Prostory"],
  },
  {
    id: "classbook",
    name: "Třídnice",
    title: "Zápisy, docházka a omluvenky.",
    description:
      "Zápisy výuky, docházka a žádosti o omluvení. Žák vidí své absence, oprávněný učitel rozhoduje o omluvení.",
    records: [
      "Zápis hodiny",
      "Docházka",
      "Žádost o omluvení",
      "Rozhodnutí učitele",
    ],
    dependencies: ["Škola", "Prostory", "Rozvrh"],
  },
] as const;

export const installCommands = [
  "curl -fsSL https://github.com/bodhq/bod/releases/latest/download/install.sh -o install.sh",
  "sh install.sh",
  "~/.local/bin/bod install --modules timetable",
].join("\n");
