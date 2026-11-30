
export type SkillIconName =
  | "php"
  | "python"
  | "go"
  | "react"
  | "javascript"
  | "tailwindcss"
  | "nextjs"
  | "laravel"
  | "typescript"
  | "figma"
  | "mysql"
  | "mongodb"
  | "postgresql"
  | "docker"
  | "linux";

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
// Urutan menentukan posisi pada marquee.
// 8 teknologi pertama = baris pertama.
// 7 teknologi terakhir = baris kedua.
// ==========================================

export const technologySkills: SkillItem[] = [
  {
    id: "php",
    name: "PHP",
    icon: "php",
  },
  {
    id: "python",
    name: "Python",
    icon: "python",
  },
  {
    id: "golang",
    name: "Golang",
    icon: "go",
  },
  {
    id: "react",
    name: "React",
    icon: "react",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "javascript",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "tailwindcss",
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: "nextjs",
  },
  {
    id: "laravel",
    name: "Laravel",
    icon: "laravel",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "typescript",
  },
  {
    id: "figma",
    name: "Figma",
    icon: "figma",
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: "mysql",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    icon: "mongodb",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    icon: "postgresql",
  },
  {
    id: "docker",
    name: "Docker",
    icon: "docker",
  },
  {
    id: "linux",
    name: "Linux",
    icon: "linux",
  },
];

// ==========================================
// PROFESSIONAL & OPERATIONAL SKILLS
//
// Data lama tetap dipertahankan.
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
