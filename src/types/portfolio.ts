
import type { LocalizedText } from "./language";

// ==========================================
// 01. SOCIAL LINKS
// ==========================================

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "instagram"
  | "youtube"
  | "website"
  | "other";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};


// ==========================================
// 02. PROFILE
// ==========================================

export type Profile = {
  name: string;

  // Jabatan atau headline profesional dalam dua bahasa.
  headline: LocalizedText;

  // Deskripsi singkat tentang diri sendiri.
  introduction: LocalizedText;

  email: string;
  location?: string;

  // Masukkan foto profil pada public/images/profile/.
  profileImage?: string;

  // Masukkan CV pada public/documents/.
  cvUrl?: string;

  socialLinks: SocialLink[];
};


// ==========================================
// 03. EDUCATION
// ==========================================

export type Education = {
  id: string;
  institution: string;
  qualification: string;
  fieldOfStudy?: string;

  startDate: string;
  endDate?: string;

  // Deskripsi pendidikan dalam dua bahasa.
  description?: LocalizedText;

  // Masukkan logo institusi jika tersedia.
  logo?: string;

  websiteUrl?: string;
};


// ==========================================
// 04. EXPERIENCE
// ==========================================

export type Experience = {
  id: string;
  company: string;
  position: string;
  employmentType?: string;
  location?: string;

  startDate: string;
  endDate?: string;

  // Deskripsi pekerjaan dalam dua bahasa.
  description: LocalizedText;

  // Poin pencapaian atau tanggung jawab.
  highlights?: LocalizedText[];

  companyLogo?: string;
  companyUrl?: string;
};


// ==========================================
// 05. SKILLS
// ==========================================

export type Skill = {
  name: string;

  // Nama icon atau logo teknologi jika digunakan.
  icon?: string;

  websiteUrl?: string;
};

export type SkillGroup = {
  id: string;

  // Nama kategori dalam dua bahasa.
  title: LocalizedText;

  skills: Skill[];
};


// ==========================================
// 06. CERTIFICATES
// ==========================================

export type Certificate = {
  id: string;

  // Nama sertifikat asli, tidak perlu diterjemahkan.
  title: string;

  institution: string;
  issuedAt: string;

  // Kategori dapat diterjemahkan.
  category: LocalizedText;

  // Masukkan gambar pada public/images/certificates/.
  // Kosongkan jika gambar belum tersedia.
  image?: string;

  // Kosongkan jika tidak memiliki link verifikasi.
  // Tombol Verify Credential nantinya tidak ditampilkan.
  credentialUrl?: string;

  description?: LocalizedText;
};


// ==========================================
// 07. PROJECTS
// ==========================================

export type Project = {
  id: string;

  // Nama proyek asli.
  title: string;

  // Deskripsi proyek dalam dua bahasa.
  description: LocalizedText;

  role?: string;
  year?: string;

  // Teknologi yang digunakan.
  technologies: string[];

  // Gambar utama pada public/images/projects/.
  image?: string;

  // Gambar tambahan jika proyek memiliki galeri.
  gallery?: string[];

  // Link GitHub dan live demo.
  githubUrl?: string;
  demoUrl?: string;

  // Menentukan apakah proyek ditampilkan sebagai unggulan.
  featured?: boolean;
};
