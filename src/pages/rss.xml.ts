import rss from "@astrojs/rss";
import { getPosts } from "../lib/wordpress";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: "RoomView Blog",
    description:
      "Furniture fit guidance, AR comparisons, and buying confidence content.",
    site: context.site!.toString(),
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.pubDate,
      description: post.description,
      link: `/blog/${post.slug}/`,
    })),
  });
}
