import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { postSlug, uiText } from "../../i18n/ui";

export async function GET(context) {
  const posts = (await getCollection("blog", (e) => e.data.lang === "en" && !e.data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${uiText.en.siteName} — Engineering Blog`,
    description: uiText.en.sections.blogSubtitle,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/en/blog/${postSlug(post.id)}/`
    }))
  });
}
