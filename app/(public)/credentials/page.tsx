import { db } from "@/src/prisma/db"
import { CredentialsClient } from "@/components/CredentialsClient"

export const metadata = {
  title: "Credentials",
  description: "Professional certifications and verified credentials.",
  alternates: { canonical: "/credentials" },
  openGraph: { url: "/credentials" },
};

export default async function CredentialsPage() {
  const certifications = await db.orm.public.Certification.orderBy((c) => c.order.asc()).all()

  return <CredentialsClient certifications={certifications} />
}
