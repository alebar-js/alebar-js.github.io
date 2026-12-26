import Image from "next/image";
import HeroScene from "@/components/HeroScene";
import Parallax from "@/components/Parallax";
import ProjectDeck from "@/components/ProjectDeck";
import portrait from "@/public/alejandro-crop.jpg";
import {
  contact,
  highlights,
  jobs,
  skills,
} from "@/lib/content";

const nav = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 =
  "font-code text-4xl font-bold leading-none tracking-tight sm:text-5xl";
const textLink =
  "font-semibold text-link underline decoration-1 underline-offset-4 hover:decoration-2";

function HeroLine({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <span className="grid grid-cols-[1.9rem_1fr] items-baseline sm:grid-cols-[4rem_1fr]">
      <span
        aria-hidden
        className="font-code text-base font-semibold text-soft sm:text-2xl"
      >
        0{number}
      </span>
      <span
        className="typed"
        style={{ "--delay": `${(number - 1) * 0.45}s` } as React.CSSProperties}
      >
        {children}{" "}
      </span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-20 rounded bg-blue px-4 py-3 text-on-blue focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-rule bg-page">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a
            href="#main"
            aria-label="Alejandro Barnola, back to top"
            className="flex items-center gap-3 font-semibold"
          >
            <Image
              src={portrait}
              alt=""
              sizes="36px"
              className="size-9 shrink-0 rounded-full object-cover max-[359px]:hidden"
            />
            <span className="hidden sm:inline">Alejandro Barnola</span>
          </a>
          <nav aria-label="Main">
            <ul className="flex gap-3 text-[0.9375rem] min-[360px]:gap-4 sm:gap-7 sm:text-base">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex h-11 items-center hover:text-link hover:underline hover:underline-offset-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <HeroScene>
          <div className={`${wrap} pt-10 sm:pt-20`}>
          <h1 className="font-code text-[clamp(1.4rem,7.4vw,2.1rem)] font-bold leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl">
            <HeroLine number={1}>
              Hi, I’m{" "}
              <span className="whitespace-nowrap text-blue">
                &lt;Alejandro /&gt;
              </span>
            </HeroLine>
            <HeroLine number={2}>I build web apps that</HeroLine>
            <HeroLine number={3}>stay fast at scale.</HeroLine>
          </h1>
          <div className="mt-10 sm:ml-16">
            <p className="max-w-[36rem] text-xl leading-relaxed text-soft">
              I’m a software engineer at FloQast, previously at American
              Express. I also design and build products for freelance clients.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4 min-[360px]:gap-x-7">
              <a
                href={`mailto:${contact.email}`}
                className="flex min-h-12 items-center rounded-lg bg-blue px-5 min-[360px]:px-6 font-semibold text-on-blue hover:bg-link"
              >
                Email me
              </a>
              <a href={contact.linkedin} className={textLink}>
                LinkedIn
              </a>
              <a href={contact.github} className={textLink}>
                GitHub
              </a>
            </div>
          </div>
          </div>
        </HeroScene>

        <section aria-label="Highlights" className="bg-deep text-white">
          <ul
            className={`${wrap} grid gap-8 pb-16 pt-8 md:grid-cols-3 md:gap-10`}
          >
            {highlights.map(({ figure, text }) => (
              <li key={figure}>
                <strong className="block font-code text-5xl font-bold leading-tight">
                  {figure}
                </strong>
                <span className="mt-1 block max-w-[34ch]">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>Experience</h2>
          <ol className="mt-12 space-y-14">
            {jobs.map((job) => (
              <li
                key={job.company}
                className="grid gap-4 md:grid-cols-[17rem_1fr] md:gap-10"
              >
                <div>
                  <h3 className="text-2xl font-bold leading-tight">
                    {job.company}
                  </h3>
                  <p className="mt-1">{job.role}</p>
                  <p className="text-soft">{job.dates}</p>
                </div>
                <ul className="max-w-[65ch] list-disc space-y-2 pl-5 marker:text-blue">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="projects"
          className="relative overflow-x-clip pb-32 pt-28 sm:pb-44 sm:pt-40"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-panel [clip-path:polygon(0_7vw,100%_0,100%_calc(100%_-_7vw),0_100%)]"
          />
          <Parallax
            distance={150}
            className="pointer-events-none absolute -right-[10vw] top-[12%] -z-10 h-[36rem] w-[56vw]"
          >
            <div
              aria-hidden
              className="size-full bg-slope-far opacity-70 [clip-path:polygon(35%_0,100%_18%,72%_100%,0_70%)]"
            />
          </Parallax>
          <Parallax
            distance={-120}
            className="pointer-events-none absolute right-[4vw] top-[48%] -z-10 hidden h-72 w-[34vw] lg:block"
          >
            <div
              aria-hidden
              className="size-full bg-coral [clip-path:polygon(0_10%,100%_0,60%_100%)]"
            />
          </Parallax>
          <div className={wrap}>
            <h2 className={`${h2} mb-12`}>Projects</h2>
            <ProjectDeck />
          </div>
        </section>

        <section id="skills" className={`${wrap} py-20 sm:py-28`}>
          <h2 className={h2}>Skills</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ area, items }) => (
              <div key={area}>
                <dt className="text-lg font-bold">{area}</dt>
                {items.map((item) => (
                  <dd key={item} className="mt-1 text-soft">
                    {item}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          <p className="mt-10">
            <strong>Education:</strong> B.S. in Computer Science, Florida
            International University, December 2020.
          </p>
        </section>
      </main>

      <footer
        id="contact"
        className="relative overflow-clip bg-deep pt-[12vw] text-white [clip-path:polygon(0_8vw,100%_0,100%_100%,0_100%)]"
      >
        <Parallax
          distance={130}
          className="pointer-events-none absolute -right-[6vw] top-[62%] h-96 w-[44vw] sm:top-[30%]"
        >
          <div
            aria-hidden
            className="size-full bg-coral [clip-path:polygon(48%_0,100%_22%,100%_100%,14%_86%)]"
          />
        </Parallax>
        <div className={`${wrap} relative pb-24 pt-10 sm:pb-32`}>
          <h2 className={h2}>Contact</h2>
          <p className="mt-6 max-w-[50ch] text-xl leading-relaxed">
            Hiring, or have a product you need built? Send me a few lines about
            it.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-8 inline-block break-all font-code text-2xl font-bold underline decoration-2 underline-offset-8 sm:text-4xl"
          >
            {contact.email}
          </a>
          <p className="mt-8 flex gap-7">
            <a href={contact.linkedin} className="font-semibold underline underline-offset-4">
              LinkedIn
            </a>
            <a href={contact.github} className="font-semibold underline underline-offset-4">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
