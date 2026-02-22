/**
 * WordPress REST API client for fetching blog posts at build time.
 *
 * Set the WORDPRESS_URL environment variable to your WordPress site URL.
 * Example: WORDPRESS_URL=https://cms.roomview.app
 */

const WP_URL = import.meta.env.WORDPRESS_URL || "https://cms.roomview.app";

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  modified: string;
  categories: number[];
  _embedded?: {
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  pubDate: Date;
  updatedDate: Date;
  category: string;
}

function stripHTML(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

function mapPost(post: WPPost): BlogPost {
  const categories = post._embedded?.["wp:term"]?.[0] ?? [];
  const category = categories[0]?.slug ?? "uncategorized";

  return {
    slug: post.slug,
    title: stripHTML(post.title.rendered),
    description: stripHTML(post.excerpt.rendered),
    content: post.content.rendered,
    pubDate: new Date(post.date),
    updatedDate: new Date(post.modified),
    category,
  };
}

export async function getPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&per_page=100&orderby=date&order=desc`
    );

    if (!res.ok) {
      console.error(`WordPress API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const posts: WPPost[] = await res.json();
    return posts.map(mapPost);
  } catch (err) {
    console.error("WordPress fetch failed:", err);
    return [];
  }
}

export async function getPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&slug=${encodeURIComponent(slug)}`
    );

    if (!res.ok) return undefined;

    const posts: WPPost[] = await res.json();
    if (posts.length === 0) return undefined;

    return mapPost(posts[0]);
  } catch (err) {
    console.error("WordPress fetch failed:", err);
    return undefined;
  }
}
