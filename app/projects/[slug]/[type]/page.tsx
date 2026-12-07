import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import StatusView from "@/components/StatusView";
import { isReal, projects, slug } from "@/data/portfolio";

type Params = { params: { slug: string; type: string } };

const find = (s: string) => projects.find((p) => slug(p.title) === s);

export function generateStaticParams() {
  return projects.flatMap((p) =>
    (["code", "live"] as const)
      .filter((t) => !isReal(t === "code" ? p.code : p.live))
      .map((t) => ({ slug: slug(p.title), type: t })),
  );
}

export function generateMetadata({ params }: Params): Metadata {
  const p = find(params.slug);
  const what = params.type === "code" ? "Source code" : "Live site";
  return { title: p ? `${p.title}: ${what} | Kamran Arshad` : "Kamran Arshad" };
}

export default function ProjectStatusPage({ params }: Params) {
  const p = find(params.slug);
  const type =
    params.type === "code" ? "code" : params.type === "live" ? "live" : null;
  if (!p || !type) return notFound();

  // If a real link is added later, send visitors straight to it.
  const url = type === "code" ? p.code : p.live;
  if (isReal(url)) redirect(url);

  return (
    <StatusView
      title={p.title}
      kind={p.kind}
      tags={p.tags}
      type={type}
      liveStatus={p.liveStatus ?? "soon"}
    />
  );
}
