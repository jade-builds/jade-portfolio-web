import { CAREER_PROFILE, getProjectById } from "@/data/career";
import { getPublicPosts } from "@/lib/posts";
import { getSiteUrl, toDate } from "@/lib/site";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(): Promise<Response> {
  const siteUrl = getSiteUrl();
  const posts = await getPublicPosts();
  const feedUrl = `${siteUrl}/feed.xml`;

  const lastBuildDate =
    posts.length > 0
      ? toDate(posts[0].publishedAt).toUTCString()
      : new Date().toUTCString();

  const itemsXml = posts
    .slice(0, 50)
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${encodeURIComponent(post.slug)}`;
      const description =
        post.summary?.trim() ||
        post.tldr.slice(0, 3).join(" ") ||
        CAREER_PROFILE.headline;
      const linkedProject = post.projectId ? getProjectById(post.projectId) : undefined;
      const categories = [
        post.kind === "daily_cs" ? "Daily CS" : "Essay",
        ...(linkedProject ? [linkedProject.code] : []),
        ...post.tags,
      ];

      const categoriesXml = categories
        .map((cat) => `<category>${escapeXml(cat)}</category>`)
        .join("");

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(postUrl)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>`,
        `      <pubDate>${escapeXml(toDate(post.publishedAt).toUTCString())}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        `      ${categoriesXml}`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${CAREER_PROFILE.name} — Technical Writing`)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(CAREER_PROFILE.headline)}</description>`,
    "    <language>ko-KR</language>",
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ]
    .filter((line) => line.length > 0)
    .join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
