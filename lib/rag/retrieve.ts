import { db } from "@/src/prisma/db";

export async function retrieve(question: string, limit: number = 4): Promise<string | null> {
  if (!process.env.GOOGLE_AI_API_KEY) {
    throw new Error("GOOGLE_AI_API_KEY is missing");
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GOOGLE_AI_API_KEY },
    body: JSON.stringify({
      model: "models/gemini-embedding-001",
      content: { parts: [{ text: question }] },
      outputDimensionality: 768,
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API Error: ${response.statusText} ${await response.text()}`);
  }

  const { embedding } = await response.json();
  const vector = embedding.values;
  
  // 2. Perform similarity search in Postgres using raw SQL and pgvector <=> operator
  const vectorString = `[${vector.join(",")}]`;

  let results = [];
  try {
    const plan = db.raw.sql`
      SELECT "content", "sourceType"
      FROM "portfolio_embeddings" AS e
      WHERE (
        e."sourceType" <> 'project' OR EXISTS (
          SELECT 1 FROM public."project" AS p
          WHERE p."id"::text = e."sourceId" AND p."isActive"
        )
      ) AND (
        e."sourceType" <> 'blog' OR EXISTS (
          SELECT 1 FROM public."blogPost" AS b
          WHERE b."id"::text = e."sourceId" AND b."published"
        )
      ) AND (
        e."sourceType" <> 'user' OR EXISTS (
          SELECT 1 FROM public."user" AS u
          WHERE u."id"::text = e."sourceId" AND u."email" = ${"charan.cvs@gmail.com"}
        )
      )
      ORDER BY "embedding" <=> ${vectorString}::vector
      LIMIT ${limit}
    `.returnsRow({
      content: "pg/text@1",
      sourceType: "pg/text@1"
    }).build();

    results = await db.runtime().query(plan).toArray();
  } catch (error) {
    console.warn("RAG Retrieve error (table may not exist or pgvector not set up):", error);
    return null;
  }

  if (!results || results.length === 0) {
    return null;
  }

  const contextParts = results.map(row => `[Source: ${String(row.sourceType).toUpperCase()}]\n${String(row.content)}`);
  return contextParts.join("\n\n---\n\n");
}
