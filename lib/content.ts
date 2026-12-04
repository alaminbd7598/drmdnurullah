// Data-access layer. Every page reads content through these functions only.
// Today they read local files in /content. Later they can call a backend
// (headless CMS or our own API) without any change to the pages.

import { books } from "@/content/books";
import { articles } from "@/content/articles";
import { trainings } from "@/content/training";
import { profile, education, experience, leadership, committees, expertRoles } from "@/content/profile";
import type { Book, BookCategory } from "@/content/types";

export async function getProfile() {
  return profile;
}

export async function getCV() {
  return { education, experience, leadership, committees, expertRoles };
}

export async function getBooks(): Promise<Book[]> {
  return books;
}

export async function getFeaturedBooks(): Promise<Book[]> {
  return books.filter((b) => b.featured);
}

export async function getBook(slug: string): Promise<Book | undefined> {
  return books.find((b) => b.slug === slug);
}

export async function getRelatedBooks(book: Book, limit = 4): Promise<Book[]> {
  const same = books.filter((b) => b.slug !== book.slug && b.category === book.category);
  const others = books.filter((b) => b.slug !== book.slug && b.category !== book.category);
  return [...same, ...others].slice(0, limit);
}

export const bookCategories: BookCategory[] = [
  "Arabic Language",
  "Aqaid & Fiqh",
  "Teacher Education",
  "Islamic Studies",
  "Hadith & Islamic Life",
  "Children",
];

export function totalVolumes(list: Book[]) {
  return list.reduce((n, b) => n + b.volumes, 0);
}

export async function getArticles() {
  return articles;
}

export async function getTrainings() {
  return trainings;
}
