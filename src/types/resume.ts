export type SkillCategory =
  | "Programming & Data"
  | "Systems & Hardware"
  | "Networking & Security"
  | "Soft Skills";

export interface SkillItem {
  id: string;
  name: string;
  kind: "technical" | "soft";
  category: SkillCategory;
  summary: string;
}

export interface ExamSubject {
  subject: string;
  grade: string;
}

export interface EducationEntry {
  id: string;
  title: string;
  institution?: string;
  year: string;
  status: "Currently Following" | "Completed";
  stream?: string;
  subjects?: ExamSubject[];
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  domain: "Cybersecurity" | "Programming" | "Data Science" | "Information Management";
}

export interface ReferenceEntry {
  name: string;
  role: string;
  organization: string;
  phone: string;
  email: string;
}

export interface LanguageEntry {
  language: string;
  proficiency: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  locationShort: string;
  address: string;
  phone: string;
  email: string;
  summary: string;
  languages: LanguageEntry[];
}
