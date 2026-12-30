import { PROJECTS, repoUrl } from "./data";
import s from "./site.module.css";

export default function Projects({ level = 3 }: { level?: 2 | 3 }) {
  const Heading = `h${level}` as "h2" | "h3";
  return (
    <ul className={s.projectList}>
      {PROJECTS.map((project) => (
        <li key={project.repo}>
          <Heading>
            <a href={repoUrl(project.repo)}>{project.title}</a>
          </Heading>
          <div>
            <p>{project.about}</p>
            {project.result && <p className={s.result}>{project.result}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
