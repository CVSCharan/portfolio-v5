import { db } from "@/src/prisma/db"
import { AboutClient } from "@/components/AboutClient"

export const metadata = {
  title: "About",
  description: "The story behind CVS Charan — background, approach, and what I build.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default async function AboutPage() {
  const user = await db.orm.public.User.where({ email: "charan.cvs@gmail.com" }).select("name", "story").first()
  return <AboutClient user={user} />
}
