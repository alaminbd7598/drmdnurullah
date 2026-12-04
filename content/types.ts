// Shared content types. When a backend/CMS is added later, it should return
// data in these same shapes so the pages do not need to change.

export type BookCategory =
  | "Arabic Language"
  | "Aqaid & Fiqh"
  | "Teacher Education"
  | "Islamic Studies"
  | "Hadith & Islamic Life"
  | "Children";

export type CoverTheme = "maroon" | "emerald" | "ivory" | "navy" | "walnut" | "teal" | "sand" | "plum";

export interface Book {
  slug: string;
  title: string;
  arabicTitle?: string;
  subtitle?: string; // e.g. "Books 1–3 (Class I–III)"
  publisher: string;
  year?: number;
  volumes: number; // counts toward the 38 total
  category: BookCategory;
  level?: string; // audience / class level
  language?: string;
  description: string;
  coverImage?: string; // real cover photo, when available (e.g. /images/books/slug.jpg)
  coverTheme: CoverTheme; // used for the designed cover until a real photo is added
  featured?: boolean;
  sampleImages?: string[]; // sample page images for the book's demo page
}

export interface Article {
  no: number;
  title: string;
  publishedIn: string[];
  year?: number;
  topic: string;
}

export interface Training {
  title: string;
  organiser: string;
  place?: string;
  date: string;
  year: number;
  international: boolean;
}

export interface Education {
  year: number;
  degree: string;
  subject: string;
  institution: string;
  result: string;
}

export interface Position {
  role: string;
  organisation: string;
  place?: string;
}
