import type { Metadata } from "next";
import { Familjen_Grotesk, Literata } from "next/font/google";
import Link from "next/link";
import { getPieces, getPosts, PROJECTS, repoUrl, STRINGS } from "./data";
import Tab from "./Tab";
import s from "./prototype.module.css";

const heading = Familjen_Grotesk({ variable: "--heading", subsets: ["latin"] });
const reading = Literata({ variable: "--reading", subsets: ["latin"] });

// A design prototype for review. It is not linked from the site.
export const metadata: Metadata = {
  title: "ch40x",
  robots: { index: false, follow: false },
};

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default function PrototypeHome() {
  const recent = getPosts()
    .filter((post) => post.written)
    .slice(0, 5);

  return (
    <div className={`${heading.variable} ${reading.variable} ${s.page}`}>
      <header className={s.top}>
        <Link href="/prototype" className={s.home}>
          ch40x
        </Link>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <Link href="/">Blog</Link>
          <Link href="/about">About</Link>
        </nav>
      </header>

      <main>
        <div className={s.intro}>
          <h1>I build agents and run models on my own machine.</h1>
          <p>
            Also guitars, motorcycles and a 70D camera. Mostly quiet, mostly
            working, from Kathmandu.
          </p>
        </div>

        <Tab pieces={getPieces()} strings={STRINGS} />

        <div className={s.guard}>
          <section id="projects" className={s.projects}>
            <h2>Projects</h2>
            <ul>
              {PROJECTS.map((project) => (
                <li key={project.repo}>
                  <h3>
                    <a href={repoUrl(project.repo)}>{project.title}</a>
                  </h3>
                  <div>
                    <p>{project.about}</p>
                    {project.result && (
                      <p className={s.result}>{project.result}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={s.writing}>
            <h2>Recent writing</h2>
            <ul>
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                  <time dateTime={post.date}>{longDate(post.date)}</time>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/">All posts</Link>
            </p>
          </section>

          <footer className={s.foot}>
            <a href="mailto:contact.chaos@proton.me">Email</a>
            <a href="https://github.com/ch40xx">GitHub</a>
            <a href="https://leetcode.com/u/ch40x/">LeetCode</a>
          </footer>
        </div>
      </main>
    </div>
  );
}
