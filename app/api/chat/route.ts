import { NextRequest } from "next/server";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { retrieve } from "@/lib/rag/retrieve";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const maxDuration = 60; // Allow more time for AI responses to stream on Vercel

const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10;

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const userAgent = req.headers.get("user-agent") ?? "";

    // Rate Limiting (Upstash Redis when configured, bounded memory fallback)
    const { ok } = await rateLimit(
      `chat:${clientKey(ip, userAgent.slice(0, 120))}`,
      MAX_REQUESTS_PER_WINDOW,
      RATE_LIMIT_WINDOW_MS
    );
    if (!ok) {
      return new Response("Rate limit exceeded. Please try again later.", { status: 429 });
    }

    const body: unknown = await req.json().catch(() => null);
    const question = body && typeof body === "object" && "question" in body && typeof body.question === "string"
      ? body.question.trim()
      : "";
    if (!question || question.length > 500) {
      return new Response("Enter a question between 1 and 500 characters.", { status: 400 });
    }

    if (!process.env.GOOGLE_AI_API_KEY) {
      return new Response("The assistant is unavailable.", { status: 503 });
    }

    const context = await retrieve(question, 15);
    if (!context) {
      return new Response("I don’t have enough portfolio information to answer right now.");
    }

    // 2. Build system prompt
    const systemPrompt = `You are an AI assistant representing CVS Charan's portfolio.
You have been given relevant excerpts from his actual resume, projects, and experience.
Answer questions about his background, skills, projects, and availability using ONLY the provided context.
If the context doesn't contain enough information, say so — do not invent details or hallucinate.
Be concise, professional, and first-person on his behalf.
Keep answers under 3 sentences unless the question requires more.

CONTEXT:
${context}`;

    // 3. Setup Gemini for streaming
    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
      model: process.env.GOOGLE_AI_CHAT_MODEL || "gemini-flash-latest",
      streaming: true,
    });

    const stream = await model.stream([
      ["system", systemPrompt],
      ["human", question],
    ], { signal: req.signal });

    // 4. Stream response back to client
    const encoder = new TextEncoder();
    return new Response(
      new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of stream) {
              if (chunk.content) {
                controller.enqueue(encoder.encode(chunk.content as string));
              }
            }
          } catch (error) {
            console.error("Streaming error:", error);
            controller.enqueue(encoder.encode("\n\n[Error streaming response]"));
          } finally {
            controller.close();
          }
        },
      }),
      { 
        headers: { 
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache, no-transform"
        } 
      }
    );
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response("An internal error occurred.", { status: 500 });
  }
}
