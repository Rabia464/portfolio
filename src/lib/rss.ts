import { getSiteUrl } from "@/lib/utils";
import { blogPosts } from "@/data/blog";

export function generateRssFeed(): string {
  const siteUrl = getSiteUrl();
  const date = new Date().toUTCString();

  const items = blogPosts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${siteUrl}/blog/${post.slug}</link>
      <guid>${siteUrl}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt}]]></description>
    </item>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Portfolio Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Thoughts on AI, engineering, and design.</description>
    <language>en-us</language>
    <lastBuildDate>${date}</lastBuildDate>
    <atom:link href="${siteUrl}/api/rss" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;
}
