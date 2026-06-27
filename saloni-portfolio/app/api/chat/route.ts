import { NextRequest, NextResponse } from "next/server";
import { chatSystemPrompt } from "@/lib/resume-context";

const MERGE_API_URL = "https://api-gateway.merge.dev/v1/responses";
const MERGE_API_KEY = process.env.MERGE_API_KEY!;

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; reset: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.reset < now) {
    rateLimitMap.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const { messages } = await req.json();

    // Build input array for Merge gateway format
    const input = [
      // System message first
      { type: "message", role: "system", content: chatSystemPrompt },
      // Conversation history
      ...messages.map((m: { role: string; content: string }) => ({
        type: "message",
        role: m.role,
        content: m.content,
      })),
    ];

    const res = await fetch(MERGE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${MERGE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4-6",
        input,
        stream: false,
        max_tokens: 500,
        include_routing_metadata: false,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Merge API error:", err);
      return NextResponse.json({ error: "Upstream API error" }, { status: 502 });
    }

    const data = await res.json();

    // Extract text from response — Merge returns Anthropic-style output array
    let text = "";
    if (data.output && Array.isArray(data.output)) {
      for (const block of data.output) {
        if (block.type === "message" && Array.isArray(block.content)) {
          for (const c of block.content) {
            if (c.type === "text") { text = c.text; break; }
          }
        }
        if (text) break;
      }
    }
    // Fallback: OpenAI-style choices
    if (!text && data.choices?.[0]?.message?.content) {
      text = data.choices[0].message.content;
    }
    // Fallback: direct content field
    if (!text && typeof data.content === "string") {
      text = data.content;
    }

    return NextResponse.json({ response: text || "Sorry, I couldn't process that. Try again." });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
