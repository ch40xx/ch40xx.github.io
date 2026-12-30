import type { Metadata } from "next";
import Link from "next/link";
import { STRINGS, type StringName } from "@/components/site/data";
import { Footer, Header } from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = {
  title: "About | ch40x",
  description: "The six things I keep coming back to, and the rest of the list.",
};

const ABOUT: Record<StringName, React.ReactNode> = {
  Camera: "A 70D. I like what happens between contrasts and highlights.",
  Body: "Calisthenics. The skincare routine is borrowed from American Psycho.",
  Guitar:
    "Distortion, alternate tunings and pentatonic scales. Steve Vai put it best: “I love that damn instrument.”",
  Motorcycles: "Affairs with two wheels. She called me a throttle freak.",
  Machines:
    "Linux, C, reverse engineering and hacking culture. Yes, I would love a backdoor to NASA.",
  Models: (
    <>
      Agents, and models that run on my own machine. The{" "}
      <Link href="/projects">projects</Link> are what I built. The{" "}
      <Link href="/posts/MachineLearning">notes</Link> are how I learned.
    </>
  ),
};

const REST = [
  ["Psychology", "Persuasion, shadow work, behavior loops"],
  ["Nature", "Mountains, clouds, the sun, sedimentation"],
  ["Puzzles", "Sudoku, ciphers, cubes and triangles"],
  ["Books", "Weird fiction, philosophy, technical manuals, books lol"],
  [
    "Learning",
    "Languages, math, the history of ideas, tabs I swear I will come back to",
  ],
  ["Also", "Movies, graffiti, walks, dreams"],
];

export default function AboutPage() {
  return (
    <div className={s.page}>
      <Header />
      <main>
        <div className={s.intro}>
          <h1>I want to be good at everything I love.</h1>
          <p>There is a lot of it. These six are the ones I keep playing.</p>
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
            <h2>The rest of the list</h2>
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
            <h2>Okay, I’ll shut up now</h2>
            <p>
              Your turn. If we share something on this list,{" "}
              <a href="mailto:contact.chaos@proton.me">email me</a>.
            </p>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
