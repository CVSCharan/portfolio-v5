"use server";

import { ingestPortfolioContent } from "@/lib/rag/ingest";
import { requireAdmin } from "@/src/lib/requireAdmin";

export async function rebuildRagIndex() {
  try {
    await requireAdmin();
    const result = await ingestPortfolioContent();
    return { success: true, count: result.count };
  } catch (error: any) {
    console.error("Failed to rebuild RAG index:", error);
    return { success: false, error: error.message || "Failed to rebuild index" };
  }
}
