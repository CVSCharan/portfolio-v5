import { db } from "@/src/prisma/db"
import { AboutClient } from "@/components/AboutClient"

export const metadata = {
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default async function AboutPage() {
  const user = await db.orm.public.User.where({ email: "charan.cvs@gmail.com" }).all().first()
  return <AboutClient user={user} />
}
