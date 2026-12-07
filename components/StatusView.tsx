"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import type { SceneKind } from "./StatusScene";

const StatusScene = dynamic(() => import("./StatusScene"), { ssr: false });

type Props = {
  title: string;
  kind: string;
  tags: string[];
  type: "code" | "live";
  liveStatus: "soon" | "expired";
};

export default function StatusView({ title, kind, tags, type, liveStatus }: Props) {
  const scene: SceneKind = type === "code" ? "code" : liveStatus;

  const lines =
    type === "code"
      ? ["Resolving repository…", "Authenticating request…", "Access check: 403, repository is private"]
      : liveStatus === "soon"
        ? ["Resolving domain…", "Pinging production server…", "Status: launching soon"]
        : ["Resolving domain…", "Checking DNS records…", "Status: domain expired, renewal pending"];

  const copy =
    type === "code"
      ? {
          badge: "Private repository",
          head: "This code isn't open for preview.",
          text: `The source for ${title} belongs to a client project, so the repository is private. I'm happy to walk you through the architecture and code on a call.`,
          cta: "Request a walkthrough",
          subject: `Code walkthrough: ${title}`,
        }
      : liveStatus === "soon"
        ? {
            badge: "Live soon",
            head: "This site isn't live yet.",
            text: `${title} is getting ready to go live. Check back soon, or ask me for a private demo right now.`,
            cta: "Ask for a demo",
            subject: `Demo request: ${title}`,
          }
        : {
            badge: "Domain expired",
            head: "This domain has expired.",
            text: `The domain for ${title} is not active at the moment. I can show you a recording or a private demo instead.`,
            cta: "Ask for a demo",
            subject: `Demo request: ${title}`,
          };

  const tone = type === "code" || liveStatus === "expired" ? "text-hot" : "text-signal";
  const toneBorder = type === "code" || liveStatus === "expired" ? "border-hot" : "border-signal";

  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(lines.length);
      return;
    }
    const id = setInterval(() => setStep((s) => (s >= lines.length ? s : s + 1)), 750);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const done = step >= lines.length;

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_circle_at_78%_45%,rgba(56,232,255,.14),transparent_60%),radial-gradient(520px_circle_at_85%_75%,rgba(255,61,139,.12),transparent_60%)]" />
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <Link href="/" className="font-display text-sm font-semibold">{profile.name}</Link>
        <Link href="/#work" className="text-sm text-mist hover:text-white">← All projects</Link>
      </header>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-6 pb-16 pt-6 md:grid-cols-2 md:px-12">
        <div>
          <p className="text-sm text-mist">
            Projects / {title} / {type === "code" ? "Source code" : "Live site"}
          </p>

          <div className="mt-5 rounded-2xl border border-line bg-panel p-5 font-mono text-sm">
            <ul className="space-y-2">
              {lines.map((l, i) => {
                const last = i === lines.length - 1;
                if (i > step) return null;
                const finished = i < step || done;
                return (
                  <li key={l} className={`rise ${last && finished ? tone : "text-mist"}`}>
                    <span className="mr-2">{finished ? "✓" : "›"}</span>
                    {l}
                    {!finished && <span className="ml-1 animate-pulse">▍</span>}
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full ${type === "code" || liveStatus === "expired" ? "bg-hot" : "bg-signal"} transition-all duration-700 ease-out`}
                style={{ width: `${Math.min(step / lines.length, 1) * 100}%` }}
              />
            </div>
          </div>

          {done && (
            <div className="rise mt-8">
              <span className={`inline-block rounded-full border ${toneBorder} px-3 py-1 text-xs font-semibold uppercase tracking-wide ${tone}`}>
                {copy.badge}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">{copy.head}</h1>
              <p className="mt-4 max-w-lg text-mist">{copy.text}</p>

              <div className="mt-6 rounded-2xl border border-line bg-panel p-5">
                <p className="text-sm text-hot">{kind}</p>
                <p className="mt-1 font-display text-xl font-semibold">{title}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mist">{t}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(copy.subject)}`}
                  className="rounded-full bg-signal px-7 py-3 font-semibold text-ink transition hover:bg-white"
                >
                  {copy.cta}
                </a>
                <Link href="/#work" className="rounded-full border border-line px-7 py-3 font-semibold transition hover:border-hot">
                  Back to projects
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="h-[320px] md:h-[540px]">
          <StatusScene kind={scene} />
        </div>
      </div>
    </main>
  );
}
