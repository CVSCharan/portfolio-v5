import { siteOrigin } from "@/lib/site-url";
import { db } from "@/src/prisma/db";
import { HomeClient } from "@/components/HomeClient";

// ISR: admin writes call revalidatePath, and this is the backstop.
export const revalidate = 300;

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: siteOrigin() },
};

async function getUser() {
  const byEmail = await db.orm.public.User.where({ email: "charan.cvs@gmail.com" }).all().first();
  if (byEmail) return byEmail;
  return (await db.orm.public.User.all().first()) ?? null;
}

export default async function HomePage() {
  const [user, featuredProjects, experiences, latestPost, latestExperiment] = await Promise.all([
    getUser(),

    // Featured, active projects in display order (desc preserves the v5 presentation).
    db.orm.public.Project
      .where({ isFeatured: true, isActive: true })
      .orderBy((p) => p.order.desc())
      .limit(2)
      .all(),

    // Recent experiences (newest were inserted first in seed, so id asc = newest first).
    db.orm.public.Experience.orderBy((e) => e.id.asc()).limit(2).all(),

    // Latest published blog post.
    db.orm.public.BlogPost
      .where({ published: true })
      .orderBy((p) => p.id.desc())
      .limit(1)
      .all()
      .then((rows) => rows[0] || null),

    // Latest lab experiment.
    db.orm.public.Project
      .where({ isExperiment: true })
      .orderBy((p) => p.id.desc())
      .limit(1)
      .all()
      .then((rows) => rows[0] || null),
  ]);

  return (
    <HomeClient
      user={user}
      featuredProjects={featuredProjects}
      experiences={experiences}
      latestPost={latestPost}
      latestExperiment={latestExperiment}
    />
  );
}
