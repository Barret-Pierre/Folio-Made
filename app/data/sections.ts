export type Section = {
  id: string;
  title: string;
  color: string;
  description: string;
};

export const sections: Section[] = [
  {
    id: "about",
    title: "À propos",
    color: "#111827",
    description: "Super description de la section",
  },
  {
    id: "projects",
    title: "Projets",
    color: "#1e293b",
    description: "Une sélection de mes projets personnels et professionnels.",
  },
  {
    id: "skills",
    title: "Compétences",
    color: "#334155",
    description: "React, Next.js, TypeScript, Node.js, Docker...",
  },
  {
    id: "experience",
    title: "Expérience",
    color: "#475569",
    description: "Mon parcours professionnel.",
  },
  {
    id: "contact",
    title: "Contact",
    color: "#64748b",
    description: "Discutons ensemble d'un projet.",
  },
];
