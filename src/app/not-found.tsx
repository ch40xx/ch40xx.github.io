import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = { title: "Page not found | ch40x" };

export default function NotFound() {
  return (
    <InnerPage title="Page not found" lead="There is nothing at this address.">
      <div className={s.article}>
        <p>
          Check the link for a typo, go to the <Link href="/">homepage</Link>,
          or look through <Link href="/posts">all posts</Link>.
        </p>
      </div>
    </InnerPage>
  );
}
