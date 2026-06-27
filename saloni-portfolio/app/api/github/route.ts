import { NextResponse } from "next/server";

const GITHUB_USER = "salonisaraf30";
let cache: { data: unknown; expires: number } | null = null;

async function ghFetch(url: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

export async function GET() {
  if (cache && cache.expires > Date.now()) {
    return NextResponse.json(cache.data);
  }

  try {
    const [profile, repos] = await Promise.all([
      ghFetch(`https://api.github.com/users/${GITHUB_USER}`),
      ghFetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`),
    ]);

    // Aggregate language bytes from top repos
    const langMap: Record<string, number> = {};
    await Promise.allSettled(
      (repos as { languages_url: string }[]).slice(0, 10).map(async (r) => {
        try {
          const langs = await ghFetch(r.languages_url);
          Object.entries(langs as Record<string, number>).forEach(([lang, bytes]) => {
            langMap[lang] = (langMap[lang] || 0) + bytes;
          });
        } catch {}
      })
    );

    const sorted = Object.entries(langMap)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6);
    const langs = Object.fromEntries(sorted);

    const data = { profile, repos, langs };
    cache = { data, expires: Date.now() + 3_600_000 };
    return NextResponse.json(data);
  } catch (err) {
    console.error("GitHub API error:", err);
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 });
  }
}
