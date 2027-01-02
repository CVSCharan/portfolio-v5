import { db } from "@/src/prisma/db";
import { uniqueExperience } from "@/lib/portfolio-records";
import { ExperienceClient } from "@/components/ExperienceClient";

export const metadata = {
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience" },
  title: "Experience",
  description:
    "My professional journey — roles, companies, and what I built along the way.",
};

export default async function ExperiencePage() {
  const experiences = await db.orm.public.Experience.orderBy([(e) => e.order.asc(), (e) => e.id.asc()]).all();

  return <ExperienceClient experiences={uniqueExperience(experiences)} />;
}
