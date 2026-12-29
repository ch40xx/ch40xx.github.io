import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { longDate } from "@/components/site/data";
import { InnerPage } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getPostSlugs().map((slug) => ({
    slug: slug.replace(/\.mdx?$/, ""),
  }));
  return slugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  return post
    ? { title: `${String(post.meta.title).trim()} | ch40x`, description: post.meta.desc }
    : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { default: Content } = await evaluate(post.content, {
    ...runtime,
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  });

  const { title, date, quote } = post.meta;
  const written = Boolean(post.content.trim());

  return (
    <InnerPage title={String(title).trim()} lead={longDate(String(date))}>
      <article className={s.article}>
        {quote && <blockquote>{quote}</blockquote>}
        {written ? <Content /> : <p>Not written yet.</p>}
      </article>
      <p className={s.back}>
        <Link href="/posts">All posts</Link>
      </p>
    </InnerPage>
  );
}
