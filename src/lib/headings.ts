export type Heading = { id: string; text: string; level: number };

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: { id?: unknown };
  children?: Node[];
};

const textOf = (node: Node): string =>
  node.value ?? (node.children ?? []).map(textOf).join("");

// A rehype plugin that fills `found` with a post's h1 to h3 headings. Run it
// after rehype-slug, which adds the ids. A heading that opens the post is left
// out, because it only repeats the title.
export function collectHeadings(found: Heading[]) {
  return () => (tree: Node) => {
    const elements = (tree.children ?? []).filter((n) => n.type === "element");
    elements.forEach((node, i) => {
      const level = Number(/^h([1-3])$/.exec(node.tagName ?? "")?.[1]);
      if (!level || i === 0) return;
      const text = textOf(node).trim().replace(/\s*[:.]$/, "");
      found.push({ id: String(node.properties?.id), text, level });
    });
  };
}
