// import Scene from "@/components/Scene";
// import Tilt from "@/components/Tilt";
// import { profile, projects, experience, skills } from "@/data/portfolio";

// export default function Home() {
//   return (
//     <main>
//       <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 backdrop-blur-md md:px-12">
//         <a href="#top" className="font-display text-sm font-semibold">{profile.name}</a>
//         <nav className="flex gap-6 text-sm text-mist">
//           <a href="#work" className="hover:text-white">Work</a>
//           <a href="#path" className="hover:text-white">Experience</a>
//           <a href="#stack" className="hover:text-white">Stack</a>
//           <a href="#contact" className="hover:text-white">Contact</a>
//         </nav>
//       </header>

//       <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-6 md:px-12">
//         <div className="absolute inset-0"><Scene /></div>
//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/40" />
//         <div className="relative z-10 max-w-2xl pt-20">
//           <h1 className="rise font-display text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl">
//             I build the apps behind live streams, parcels and payments.
//           </h1>
//           <p className="rise d1 mt-6 max-w-lg text-lg text-mist">
//             Full-stack developer with 3+ years of client work in Next.js, Nest.js and Node.js. I take a project from requirements to a deployed product.
//           </p>
//           <div className="rise d2 mt-9 flex flex-wrap gap-4">
//             <a href="#work" className="rounded-full bg-signal px-7 py-3 font-semibold text-ink transition hover:bg-white">See my projects</a>
//             <a href="#contact" className="rounded-full border border-line px-7 py-3 font-semibold transition hover:border-hot">Hire me</a>
//           </div>
//           <p className="rise d3 mt-10 text-sm text-mist">5+ client accounts led. 50+ pages in a single product. A frontend delivered a week early.</p>
//         </div>
//       </section>

//       <section id="work" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
//         <h2 className="font-display text-3xl font-semibold md:text-4xl">Projects I shipped</h2>
//         <div className="mt-12 grid gap-6 md:grid-cols-2">
//           {projects.map((p) => (
//             <Tilt key={p.title} className={`rounded-2xl border border-line p-7 ${p.featured ? "md:col-span-2" : ""}`}>
//               <p className="text-sm text-hot">{p.kind}</p>
//               <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
//               <p className="mt-3 max-w-2xl text-mist">{p.desc}</p>
//               <ul className="mt-5 flex flex-wrap gap-2">
//                 {p.tags.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mist">{t}</li>)}
//               </ul>
//               <div className="mt-6 flex gap-5 text-sm font-semibold">
//                 <a href={p.live} className="text-signal hover:text-white">Live site</a>
//                 <a href={p.code} className="text-signal hover:text-white">Source code</a>
//               </div>
//             </Tilt>
//           ))}
//         </div>
//       </section>

//       <section id="path" className="mx-auto max-w-4xl px-6 pb-28 md:px-12">
//         <h2 className="font-display text-3xl font-semibold md:text-4xl">Where I have worked</h2>
//         <ol className="mt-12 border-l border-line">
//           {experience.map((e) => (
//             <li key={e.role} className="relative pb-10 pl-8 last:pb-0">
//               <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-hot shadow-[0_0_14px_#ff3d8b]" />
//               <p className="text-sm text-mist">{e.when}</p>
//               <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
//               <p className="mt-2 max-w-xl text-mist">{e.text}</p>
//             </li>
//           ))}
//         </ol>
//       </section>

//       <section id="stack" className="mx-auto max-w-6xl px-6 pb-28 md:px-12">
//         <h2 className="font-display text-3xl font-semibold md:text-4xl">What I work with</h2>
//         <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//           {Object.entries(skills).map(([group, items]) => (
//             <div key={group}>
//               <h3 className="font-display text-lg text-signal">{group}</h3>
//               <ul className="mt-4 space-y-2 text-mist">{items.map((s) => <li key={s}>{s}</li>)}</ul>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section id="contact" className="border-t border-line px-6 py-28 text-center md:px-12">
//         <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold md:text-5xl">Have a product to build? Let&apos;s talk.</h2>
//         <a href={`mailto:${profile.email}`} className="mt-8 inline-block text-xl text-signal underline-offset-8 hover:underline">{profile.email}</a>
//         <p className="mt-3 text-mist">{profile.phone}</p>
//         <div className="mt-8 flex justify-center gap-6 text-sm font-semibold">
//           <a href={profile.linkedin} className="hover:text-hot">LinkedIn</a>
//           <a href={profile.github} className="hover:text-hot">GitHub</a>
//           <a href={profile.cv} className="hover:text-hot">Download CV</a>
//         </div>
//         <p className="mt-16 text-sm text-mist">© {new Date().getFullYear()} {profile.name}</p>
//       </section>
//     </main>
//   );
// }
// import ProfilePhoto from "@/components/ProfilePhoto";
import ProjectLinks from "@/components/ProjectLinks";
import Tilt from "@/components/Tilt";
import Scene from "@/components/Scene";
import { profile, projects, experience, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 backdrop-blur-md md:px-12">
        <a href="#top" className="font-display text-sm font-semibold">
          {profile.name}
        </a>
        <nav className="flex gap-6 text-sm text-mist">
          <a href="#work" className="hover:text-white">
            Work
          </a>
          <a href="#path" className="hover:text-white">
            Experience
          </a>
          <a href="#stack" className="hover:text-white">
            Stack
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </nav>
      </header>

      <section
        id="top"
        className="relative flex min-h-screen items-center overflow-hidden px-6 md:px-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_circle_at_78%_45%,rgba(56,232,255,.14),transparent_60%),radial-gradient(520px_circle_at_85%_75%,rgba(255,61,139,.12),transparent_60%)]" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 pb-16 pt-28 md:grid-cols-[1.25fr_1fr]">
          <div className="absolute inset-0">
            <Scene />
          </div>
          <div>
            <h1 className="rise font-display text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl">
              I build the apps behind live streams, parcels and payments.
            </h1>
            <p className="rise d1 mt-6 max-w-lg text-lg text-mist">
              Full-stack developer with 3+ years of client work in Next.js,
              Nest.js and Node.js. I take a project from requirements to a
              deployed product.
            </p>
            <div className="rise d2 mt-9 flex flex-wrap gap-4">
              <a
                href="#work"
                className="rounded-full bg-signal px-7 py-3 font-semibold text-ink transition hover:bg-white"
              >
                See my projects
              </a>
              <a
                href={profile.cv}
                download
                className="rounded-full border border-signal px-7 py-3 font-semibold text-signal transition hover:bg-signal hover:text-ink"
              >
                Download CV
              </a>
              <a
                href="#contact"
                className="rounded-full border border-line px-7 py-3 font-semibold transition hover:border-hot"
              >
                Hire me
              </a>
            </div>
            <p className="rise d3 mt-10 text-sm text-mist">
              5+ client accounts led. 50+ pages in a single product. A frontend
              delivered a week early.
            </p>
          </div>
          <div className="rise d1 order-first mx-auto w-full max-w-[260px] md:order-none md:max-w-sm">
            {/* <ProfilePhoto /> */}
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Projects I shipped
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Tilt
              key={p.title}
              className={`rounded-2xl border border-line p-7 ${p.featured ? "md:col-span-2" : ""}`}
            >
              <p className="text-sm text-hot">{p.kind}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                {p.title}
              </h3>
              <p className="mt-3 max-w-2xl text-mist">{p.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-xs text-mist"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <ProjectLinks project={p} />
            </Tilt>
          ))}
        </div>
      </section>

      <section id="path" className="mx-auto max-w-4xl px-6 pb-28 md:px-12">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Where I have worked
        </h2>
        <ol className="mt-12 border-l border-line">
          {experience.map((e) => (
            <li key={e.role} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-hot shadow-[0_0_14px_#ff3d8b]" />
              <p className="text-sm text-mist">{e.when}</p>
              <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
              <p className="mt-2 max-w-xl text-mist">{e.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="stack" className="mx-auto max-w-6xl px-6 pb-28 md:px-12">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          What I work with
        </h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-display text-lg text-signal">{group}</h3>
              <ul className="mt-4 space-y-2 text-mist">
                {items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-line px-6 py-28 text-center md:px-12"
      >
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold md:text-5xl">
          Have a product to build? Let&apos;s talk.
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-xl text-signal underline-offset-8 hover:underline"
        >
          {profile.email}
        </a>
        <p className="mt-3 text-mist">{profile.phone}</p>
        <div className="mt-8 flex justify-center gap-6 text-sm font-semibold">
          <a href={profile.linkedin} className="hover:text-hot">
            LinkedIn
          </a>
          <a href={profile.github} className="hover:text-hot">
            GitHub
          </a>
          <a href={profile.cv} download className="hover:text-hot">
            Download CV
          </a>
        </div>
        <p className="mt-16 text-sm text-mist">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </section>
    </main>
  );
}
