import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { postSlug, uiText } from "../i18n/ui";

export async function GET(context) {
  const posts = (await getCollection("blog", (e) => e.data.lang === "zh" && !e.data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${uiText.zh.siteName} — 技术博客`,
    description: uiText.zh.sections.blogSubtitle,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${postSlug(post.id)}/`
    }))
  });
}
