import type { Metadata } from "next";
import ListofThings from "@/components/ListofThings";
import { InnerPage } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = { title: "About | ch40x" };

export default function AboutPage() {
  return (
    <InnerPage title="About Me">
      <div className={s.article}>
        <p>
          I am aspiring to be knowledgeable in most of the fields I love.
          Speaking of things I love—there are many. If we list them all, it
          might seem unreal. So to keep it simple, here are just a few:
        </p>
        <ListofThings />
        <p>
          If you&apos;d like to connect, you can{" "}
          <a href="mailto:contact.chaos@proton.me">email</a> me.
        </p>
      </div>
    </InnerPage>
  );
}
