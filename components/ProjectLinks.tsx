import Link from "next/link";
import { isReal, slug, type Project } from "@/data/portfolio";

const base = "inline-flex items-center gap-2 text-signal transition hover:text-white";
const badge =
  "rounded-full border border-line px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-mist";

export default function ProjectLinks({ project }: { project: Project }) {
  const s = slug(project.title);
  return (
    <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold">
      {isReal(project.live) ? (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className={base}>
          Live site <span aria-hidden>↗</span>
        </a>
      ) : (
        <Link href={`/projects/${s}/live`} className={base}>
          Live site <span className={badge}>{project.liveStatus === "expired" ? "expired" : "soon"}</span>
        </Link>
      )}
      {isReal(project.code) ? (
        <a href={project.code} target="_blank" rel="noopener noreferrer" className={base}>
          Source code <span aria-hidden>↗</span>
        </a>
      ) : (
        <Link href={`/projects/${s}/code`} className={base}>
          Source code <span className={badge}>private</span>
        </Link>
      )}
    </div>
  );
}
