
export type SkillIconName =
  | "code"
  | "layers"
  | "braces"
  | "network"
  | "database"
  | "box"
  | "palette"
  | "pen-tool"
  | "users"
  | "calendar"
  | "chart"
  | "clipboard"
  | "package"
  | "shield";

export type SkillItem = {
  id: string;
  name: string;
  icon: SkillIconName;
};

export type OperationalSkill = {
  id: string;
  name: {
    en: string;
    id: string;
  };
};

// ==========================================
// TECHNOLOGIES & TOOLS
//
// Tambahkan teknologi baru di sini.
// ==========================================

export const technologySkills: SkillItem[] = [
  {
    id: "php",
    name: "PHP",
    icon: "code",
  },
  {
    id: "laravel",
    name: "Laravel",
    icon: "layers",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "braces",
  },
  {
    id: "rest-api",
    name: "RESTful API",
    icon: "network",
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: "database",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    icon: "database",
  },
  {
    id: "docker",
    name: "Docker",
    icon: "box",
  },
  {
    id: "figma",
    name: "Figma",
    icon: "pen-tool",
  },
  {
    id: "canva",
    name: "Canva",
    icon: "palette",
  },
];

// ==========================================
// PROFESSIONAL & OPERATIONAL SKILLS
//
// Tambahkan kemampuan profesional di sini.
// ==========================================

export const operationalSkills: OperationalSkill[] = [
  {
    id: "team-coordination",
    name: {
      en: "Team Coordination",
      id: "Koordinasi Tim",
    },
  },
  {
    id: "program-planning",
    name: {
      en: "Program Planning",
      id: "Perencanaan Program",
    },
  },
  {
    id: "monitoring",
    name: {
      en: "Monitoring & Evaluation",
      id: "Monitoring & Evaluasi",
    },
  },
  {
    id: "reporting",
    name: {
      en: "Periodic Reporting",
      id: "Pelaporan Berkala",
    },
  },
  {
    id: "logistics",
    name: {
      en: "Logistics & Inventory",
      id: "Logistik & Inventaris",
    },
  },
  {
    id: "sop",
    name: {
      en: "SOP Compliance",
      id: "Kepatuhan SOP",
    },
  },
];
