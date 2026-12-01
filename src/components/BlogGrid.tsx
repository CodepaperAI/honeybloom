import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="post-list" data-batch="">
      {posts.map((post) => {
        const category = post.categories?.[0] ?? post.meta?.articleSection ?? "Article";
        const date = formatBlogDate(post);

        return (
          <article className="post-card" key={post.id}>
            <div className="media">
              {post.featuredImage ? (
                // Remote images from the Uplift CMS; plain img keeps domain config simple.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.featuredImage} alt="" loading="lazy" />
              ) : (
                <span className="post-card__ph" aria-hidden="true" />
              )}
            </div>
            <div className="post-card__body">
              <span className="post-card__cat">{category}</span>
              <h3 className="post-card__title">
                <Link className="post-card__link" href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>
              {post.excerpt ? <p>{post.excerpt}</p> : null}
              <p className="post-card__meta">
                {[post.authorName, date].filter(Boolean).join(" · ")}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
