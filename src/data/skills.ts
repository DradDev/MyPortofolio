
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

export type CapabilityItem = {
  id: string;
  index: string;
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
};

// ==========================================
// CAPABILITIES
//
// Tambahkan kemampuan profesional di sini.
// ==========================================

export const capabilities: CapabilityItem[] = [
  {
    id: "backend-development",
    index: "01",
    title: {
      en: "Backend Development",
      id: "Pengembangan Backend",
    },
    description: {
      en: "Building backend features and RESTful APIs using PHP and Laravel, including troubleshooting and system maintenance.",
      id: "Membangun fitur backend dan RESTful API menggunakan PHP dan Laravel, termasuk troubleshooting serta pemeliharaan sistem.",
    },
  },
  {
    id: "frontend-development",
    index: "02",
    title: {
      en: "Frontend Development",
      id: "Pengembangan Frontend",
    },
    description: {
      en: "Developing web interfaces with JavaScript and connecting them to backend services.",
      id: "Mengembangkan antarmuka web menggunakan JavaScript serta menghubungkannya dengan layanan backend.",
    },
  },
  {
    id: "api-integration",
    index: "03",
    title: {
      en: "API & System Integration",
      id: "Integrasi API & Sistem",
    },
    description: {
      en: "Integrating frontend applications with backend APIs to support reliable data exchange between services.",
      id: "Mengintegrasikan aplikasi frontend dengan backend API untuk mendukung pertukaran data antarlayanan.",
    },
  },
  {
    id: "database-management",
    index: "04",
    title: {
      en: "Database Management",
      id: "Pengelolaan Database",
    },
    description: {
      en: "Working with relational and NoSQL databases, including MySQL and MongoDB.",
      id: "Bekerja dengan database relasional dan NoSQL, termasuk MySQL dan MongoDB.",
    },
  },
  {
    id: "ui-ux-design",
    index: "05",
    title: {
      en: "UI/UX Design",
      id: "Desain UI/UX",
    },
    description: {
      en: "Designing user interfaces and preparing visual prototypes using Figma.",
      id: "Merancang antarmuka pengguna dan menyiapkan prototipe visual menggunakan Figma.",
    },
  },
  {
    id: "technical-operations",
    index: "06",
    title: {
      en: "Technical Coordination & Operations",
      id: "Koordinasi Teknis & Operasional",
    },
    description: {
      en: "Coordinating teams, planning programs, monitoring activities, and managing operational workflows.",
      id: "Mengoordinasikan tim, merencanakan program, memantau kegiatan, dan mengelola alur kerja operasional.",
    },
  },
];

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
// Data lama dipertahankan sementara.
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
