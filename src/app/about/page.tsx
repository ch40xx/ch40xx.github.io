import type { Metadata } from "next";
import Link from "next/link";
import { STRINGS, type StringName } from "@/components/site/data";
import { Footer, Header } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = {
  title: "About | ch40x",
  description: "What I work on, and what I do outside of it.",
};

const ABOUT: Record<StringName, React.ReactNode> = {
  Camera: "Photography, with a 70D.",
  Physique: "Calisthenics.",
  Guitar: "Distortion, alternate tunings, pentatonic scales.",
  Motorcycles: "Riding.",
  Machines: "Linux, C, reverse engineering, security.",
  Models: (
    <>
      Agents and locally run models. See the{" "}
      <Link href="/projects">projects</Link> and the{" "}
      <Link href="/posts/MachineLearning">machine learning notes</Link>.
    </>
  ),
};

const REST = [
  ["Psychology", "Persuasion, shadow work, behavior loops"],
  ["Nature", "Mountains, clouds, sedimentation"],
  ["Puzzles", "Sudoku, ciphers, cubes"],
  ["Books", "Weird fiction, philosophy, technical manuals"],
  ["Learning", "Languages, math, history of ideas"],
  ["Also", "Film, graffiti, walking"],
];

export default function AboutPage() {
  return (
    <div className={s.page}>
      <Header />
      <main>
        <div className={s.intro}>
          <h1>About</h1>
          <p>
            I build software and run machine learning models on my own hardware.
            Outside of that, I practice a few things and try to do them well.
          </p>
        </div>

        <dl className={s.neck}>
          {STRINGS.map((name, row) => (
            <div
              key={name}
              style={{ "--gauge": `${1 + row}px` } as React.CSSProperties}
            >
              <dt>{name}</dt>
              <dd>{ABOUT[name]}</dd>
            </div>
          ))}
        </dl>

        <div className={s.guard}>
          <section>
            <h2>Other interests</h2>
            <dl className={s.rest2}>
              {REST.map(([name, things]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{things}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={s.hello}>
            <h2>Contact</h2>
            <p>
              <a href="mailto:contact.chaos@proton.me">contact.chaos@proton.me</a>
            </p>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
