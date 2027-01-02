import { db } from "@/src/prisma/db";
import { HackerTerminal } from "@/components/HackerTerminal";
import LabClient from "@/components/LabClient";

export const metadata = {
  alternates: { canonical: "/lab" },
  openGraph: { url: "/lab" },
  title: "Lab | Experiments",
  description: "Technical work-in-progress, raw implementations, and unpolished experiments.",
};

export default async function LabPage() {
  const experiments = await db.orm.public.Project
    .where({ isExperiment: true, isActive: true })
    .orderBy((p) => p.order.asc())
    .all();

  return (
    <>
      <LabClient experiments={experiments} />
      <HackerTerminal />
    </>
  );
}
