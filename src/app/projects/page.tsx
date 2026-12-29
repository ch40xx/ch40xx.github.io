import type { Metadata } from "next";
import Projects from "@/components/site/Projects";
import { InnerPage } from "@/components/site/Shell";

export const metadata: Metadata = { title: "Projects | ch40x" };

export default function ProjectsPage() {
  return (
    <InnerPage
      title="Projects"
      lead={
        <>
          The code is on{" "}
          <a href="https://github.com/ch40xx?tab=repositories">GitHub</a>.
        </>
      }
    >
      <Projects level={2} />
    </InnerPage>
  );
}
