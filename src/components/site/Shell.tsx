import Link from "next/link";
import Logo from "./Logo";
import s from "./site.module.css";
import Title from "./Title";

export function Header() {
  return (
    <header className={s.top}>
      <Link href="/" aria-label="ch40x, home">
        <Logo />
      </Link>
      <nav aria-label="Main">
        <Link href="/projects">Projects</Link>
        <Link href="/posts">Blog</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={s.foot}>
      <a href="mailto:contact.chaos@proton.me">Email</a>
      <a href="https://github.com/ch40xx">GitHub</a>
      <a href="https://leetcode.com/u/ch40x/">LeetCode</a>
    </footer>
  );
}

// Every page except the homepage: a title on the body colour, then the pickguard.
export function InnerPage({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={s.page}>
      <Header />
      <main>
        <div className={`${s.intro} ${s.inner}`}>
          <h1>
            <Title>{title}</Title>
          </h1>
          {lead && <p>{lead}</p>}
        </div>
        <div className={s.guard}>
          {children}
          <Footer />
        </div>
      </main>
    </div>
  );
}
