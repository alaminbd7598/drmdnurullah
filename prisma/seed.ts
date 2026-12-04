// Copies everything in /content into the MySQL database (safe to run again).
// Usage: DATABASE_URL=... npm run db:push && npm run db:seed
import { prisma } from "../lib/db";
import { books } from "../content/books";
import { articles } from "../content/articles";
import { trainings } from "../content/training";
import { profile, education, experience, leadership, committees, expertRoles } from "../content/profile";

async function main() {
  for (const [i, b] of books.entries()) {
    const { sampleImages, ...data } = b;
    void sampleImages;
    await prisma.book.upsert({ where: { slug: b.slug }, update: { ...data, sortOrder: i }, create: { ...data, sortOrder: i } });
  }

  const p = {
    name: profile.name, fullName: profile.fullName, arabicName: profile.arabicName, tagline: profile.tagline,
    title: profile.title, department: profile.department, portrait: profile.portrait, email: profile.email,
    facebookLabel: profile.facebook.label, facebookUrl: profile.facebook.url || null, location: profile.location,
    summary: profile.summary, bio: profile.bio, highlights: profile.highlights, researchAreas: profile.researchAreas,
    languages: profile.languages, stats: profile.stats, media: profile.media,
  };
  await prisma.profile.upsert({ where: { id: 1 }, update: p, create: { id: 1, ...p } });

  for (const a of articles) await prisma.article.upsert({ where: { no: a.no }, update: a, create: a });

  await prisma.training.deleteMany();
  await prisma.training.createMany({ data: trainings });
  await prisma.education.deleteMany();
  await prisma.education.createMany({ data: education });
  await prisma.position.deleteMany();
  await prisma.position.createMany({
    data: [
      ...experience.map((x, i) => ({ type: "experience", ...x, sortOrder: i })),
      ...leadership.map((x, i) => ({ type: "leadership", ...x, sortOrder: i })),
      ...committees.map((role, i) => ({ type: "committee", role, sortOrder: i })),
      ...expertRoles.map((role, i) => ({ type: "expert", role, sortOrder: i })),
    ],
  });
  console.log(`Seeded ${books.length} books, ${articles.length} articles, ${trainings.length} trainings.`);
}

main().finally(() => prisma.$disconnect());
