import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, longDate } from "@/components/site/data";
import { InnerPage } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";
import Title from "@/components/site/Title";

export const metadata: Metadata = { title: "Blog | ch40x" };

export default function PostsPage() {
  const posts = getPosts();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <InnerPage title="Blog">
      {years.map((year) => (
        <section key={year} className={s.year2}>
          <h2>{year}</h2>
          <ul className={s.postList}>
            {posts
              .filter((post) => post.date.startsWith(year))
              .map((post) => (
                <li key={post.slug}>
                  <Link href={`/posts/${post.slug}`}><Title>{post.title}</Title></Link>
                  <span className={s.kind}>
                    <time dateTime={post.date}>{longDate(post.date)}</time>
                    {!post.written && ", not written yet"}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </InnerPage>
  );
}
