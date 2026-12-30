import Link from "next/link";
import { getPieces, getPosts, longDate, STRINGS } from "@/components/site/data";
import Projects from "@/components/site/Projects";
import { Footer, Header } from "@/components/site/Shell";
import Tab from "@/components/site/Tab";
import s from "@/components/site/site.module.css";
import Title from "@/components/site/Title";

export default function HomePage() {
  const recent = getPosts()
    .filter((post) => post.written)
    .slice(0, 5);

  return (
    <div className={s.page}>
      <Header />
      <main>
        <div className={s.intro}>
          <h1>I build agents and run models on my own machine.</h1>
          <p>
            Also guitar, motorcycles and photography. Based in Kathmandu.
          </p>
        </div>

        <Tab pieces={getPieces()} strings={STRINGS} />

        <div className={s.guard}>
          <section>
            <h2>Projects</h2>
            <Projects />
          </section>

          <section className={s.writing}>
            <h2>Recent writing</h2>
            <ul>
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link href={`/posts/${post.slug}`}><Title>{post.title}</Title></Link>
                  <time dateTime={post.date}>{longDate(post.date)}</time>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/posts">All posts</Link>
            </p>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
