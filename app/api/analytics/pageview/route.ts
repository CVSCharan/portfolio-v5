import { NextResponse } from "next/server"
import { db } from "@/src/prisma/db"
import { clientKey, rateLimit } from "@/lib/rate-limit"

const BOT_PATTERN = /bot|crawler|spider|headless|lighthouse|pingdom|uptime/i

export async function POST(req: Request) {
  try {
    const origin = req.headers.get("origin")
    const host = req.headers.get("host")
    if (origin && host && new URL(origin).host !== host) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const userAgentHeader = req.headers.get("user-agent") ?? ""
    if (BOT_PATTERN.test(userAgentHeader)) {
      // Silently accept so crawlers don't retry, but don't write a row.
      return NextResponse.json({ success: true, skipped: true })
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    const { ok } = await rateLimit(
      `pageview:${clientKey(ip, userAgentHeader.slice(0, 120))}`,
      30,
      60_000
    )
    if (!ok) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const body = await req.json()
    const { path, referrer, userAgent } = body

    if (typeof path !== "string" || !path.startsWith("/") || path.length > 512) {
      return NextResponse.json({ error: "Path is required" }, { status: 400 })
    }

    await db.orm.public.PageView.create({
      path,
      referrer: typeof referrer === "string" ? referrer.slice(0, 512) : null,
      userAgent: typeof userAgent === "string" ? userAgent.slice(0, 512) : null,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving page view:", error)
    return NextResponse.json({ error: "Failed to record page view" }, { status: 500 })
  }
}
