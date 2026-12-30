import { getAllPosts, getPostBySlug } from "@/lib/posts";

// Thin to thick, top to bottom, like the strings in guitar tab.
export const STRINGS = [
  "Camera",
  "Physique",
  "Guitar",
  "Motorcycles",
  "Machines",
  "Models",
] as const;
export type StringName = (typeof STRINGS)[number];

export type Piece = {
  title: string;
  href: string;
  month: string; // YYYY-MM
  string: StringName;
  kind: "post" | "project";
  written: boolean;
};

const POST_STRING: Record<string, StringName> = {
  "my-70": "Camera",
  "cales-thenx": "Physique",
  "guitar-hero": "Guitar",
  "loves-re": "Motorcycles",
  "back-doors": "Machines",
  "python-ing": "Machines",
  "icp-eth": "Machines",
  "hello-world": "Machines",
  "first-post": "Machines",
};

// Facts and figures come from each project's public README.
export const PROJECTS = [
  {
    title: "Mouse visual cortex",
    repo: "mcorte-x-enc0de",
    month: "2026-12",
    about:
      "Do vision models trained on ImageNet predict what neurons in a mouse’s visual cortex do?",
    result:
      "In the primary visual area, three of the four trained networks reach 0.17–0.18 of the noise ceiling, against 0.09–0.12 untrained. A 16×12-pixel image alone gets 0.15.",
  },
  {
    title: "Issue triage agent",
    repo: "issues_triage_agent",
    month: "2026-12",
    about:
      "Labels new GitHub issues, spots missing details and drafts a reply for a maintainer to approve.",
    result:
      "On 100 held-out issues it ties with a single prompt on labels. It finds 7 of 17 incomplete bug reports where the prompt finds 1, for about 5.5 times the tokens.",
  },
  {
    title: "Research agent",
    repo: "research_agent",
    month: "2026-12",
    about:
      "Reads a week of GitHub releases and writes a short report, checking each line against its source.",
    result:
      "The default local model lets 26 of 147 unsupported claims through. Without its number check, that was 129.",
  },
  {
    title: "Clinical guideline search",
    repo: "clinical-guideline-rag",
    month: "2026-07",
    about:
      "Answers questions from PDF clinical guidelines with citations, using a local model on one 16 GB graphics card.",
    result: null,
  },
  {
    title: "YenYOLO",
    repo: "YenYOLO",
    month: "2025-08",
    about: "Finds and names Japanese yen coins in a photo.",
    result: null,
  },
];

export const repoUrl = (repo: string) => `https://github.com/ch40xx/${repo}`;

export function getPosts() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
    title: String(post.meta.title).trim(),
    date: String(post.meta.date),
    written: Boolean(getPostBySlug(post.slug)?.content.trim()),
  }));
}

export function getPieces(): Piece[] {
  return [
    ...PROJECTS.map((p) => ({
      title: p.title,
      href: repoUrl(p.repo),
      month: p.month,
      string: "Models" as const,
      kind: "project" as const,
      written: true,
    })),
    ...getPosts().map((p) => ({
      title: p.title,
      href: `/posts/${p.slug}`,
      month: p.date.slice(0, 7),
      string: POST_STRING[p.slug] ?? ("Models" as const),
      kind: "post" as const,
      written: p.written,
    })),
  ];
}

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
