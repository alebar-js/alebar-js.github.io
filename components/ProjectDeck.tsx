"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";
import { useRef, useState } from "react";
import { projects, type Project } from "@/lib/content";
import calendarShot from "@/public/courtify-calendar.png";
import phoneShot from "@/public/courtify-phone.png";
import { useReducedMotion } from "./useReducedMotion";

const looks: Record<Project["look"], string> = {
  blue: "bg-[#087ea4] text-white",
  coral: "bg-[#fa8072] text-[#10252e]",
  violet: "bg-[#5d5988] text-white",
  ink: "bg-[#10252e] text-white",
};

/** How each place in the pile sits, from the top card down. */
const pile = [
  { rotate: -2, y: 0, scale: 1 },
  { rotate: 4, y: 10, scale: 0.98 },
  { rotate: -6, y: 18, scale: 0.96 },
  { rotate: 8, y: 26, scale: 0.94 },
];

function Art({ project }: { project: Project }) {
  switch (project.art) {
    case "calendar":
      return (
        <>
          <Image
            src={calendarShot}
            alt=""
            draggable={false}
            sizes="640px"
            className="absolute left-5 top-5 h-[125%] w-auto max-w-none rounded-lg"
          />
          <Image
            src={phoneShot}
            alt=""
            draggable={false}
            sizes="128px"
            className="absolute right-6 top-10 w-28 rounded-xl shadow-xl"
          />
        </>
      );
    case "cubes":
      return (
        <svg viewBox="0 0 320 180" className="size-full">
          {[
            [92, 104, 40, "#fa8072", "#d8604f", "#ffb3a8"],
            [160, 74, 52, "#4fb8d9", "#2b8dac", "#a5dff0"],
            [232, 110, 34, "#f2c14e", "#c9982a", "#f9dd98"],
          ].map(([x, y, s, front, side, top]) => {
            const [cx, cy, r] = [Number(x), Number(y), Number(s)];
            const h = r / 2;
            return (
              <g key={cx}>
                <path fill={String(top)} d={`M${cx} ${cy - r}l${r} ${h}l${-r} ${h}l${-r} ${-h}z`} />
                <path fill={String(front)} d={`M${cx - r} ${cy - h}l${r} ${h}v${r}l${-r} ${-h}z`} />
                <path fill={String(side)} d={`M${cx + r} ${cy - h}l${-r} ${h}v${r}l${r} ${-h}z`} />
              </g>
            );
          })}
        </svg>
      );
    case "layout":
      return (
        <svg viewBox="0 0 320 180" className="size-full" fill="#10252e">
          <rect x="40" y="28" width="240" height="170" rx="10" fill="#fff" />
          <rect x="60" y="46" width="44" height="8" rx="4" />
          <rect x="196" y="46" width="64" height="8" rx="4" opacity=".3" />
          <rect x="60" y="76" width="112" height="16" rx="4" />
          <rect x="60" y="100" width="84" height="16" rx="4" />
          <rect x="60" y="132" width="52" height="18" rx="9" fill="#5d5988" />
          <circle cx="222" cy="116" r="36" fill="#fa8072" />
        </svg>
      );
    case "code":
      return (
        <div className="flex size-full items-center justify-center font-code text-4xl font-bold text-[#6cc7e4]">
          &lt;Alejandro /&gt;
        </div>
      );
  }
}

function Card({
  project,
  place,
  onSwiped,
  controls,
}: {
  project: Project;
  place: number;
  onSwiped: () => void;
  controls: React.RefObject<Map<string, (direction: number) => void>>;
}) {
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const lean = useTransform(x, [-300, 300], [-14, 14]);
  const leaving = useRef(false);
  const dragged = useRef(false);
  const isTop = place === 0;
  const rest = pile[Math.min(place, pile.length - 1)];

  const toss = async (direction: number) => {
    if (leaving.current) return;
    leaving.current = true;
    if (!still) {
      await animate(x, direction * 460, { duration: 0.24, ease: "easeOut" });
    }
    onSwiped(); // Now at the bottom of the pile, so it slides back in underneath.
    if (still) x.set(0);
    else await animate(x, 0, { type: "spring", stiffness: 260, damping: 28 });
    leaving.current = false;
  };

  const handleDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const flicked = Math.abs(velocity.x) > 450 && Math.abs(offset.x) > 20;
    if (Math.abs(offset.x) > 110 || flicked) {
      void toss(Math.sign(flicked ? velocity.x : offset.x));
    } else {
      void animate(x, 0, { type: "spring", stiffness: 420, damping: 26 });
    }
  };

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: 10 - place }}
      initial={false}
      animate={rest}
      transition={still ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
    >
      <motion.article
        ref={() => {
          const map = controls.current;
          map.set(project.title, toss);
          return () => void map.delete(project.title);
        }}
        aria-hidden={!isTop}
        inert={!isTop}
        aria-label={project.title}
        drag={isTop ? "x" : false}
        dragMomentum={false}
        dragSnapToOrigin={false}
        onPointerDownCapture={() => (dragged.current = false)}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={handleDragEnd}
        onClickCapture={(event) => {
          // Letting go of a drag over a link shouldn't open it.
          if (dragged.current) event.preventDefault();
        }}
        style={{ x, rotate: lean, touchAction: "pan-y" }}
        className={`flex size-full select-none flex-col overflow-hidden rounded-2xl shadow-[0_18px_40px_-18px_rgb(16_37_46/0.55)] ${
          looks[project.look]
        } ${isTop ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <div aria-hidden className="pointer-events-none relative h-[42%] shrink-0 overflow-hidden bg-black/15">
          <Art project={project} />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
          <p className="mt-2 leading-normal">{project.text}</p>
          <p className="mt-auto pt-3 font-code leading-snug">{project.stack.join(", ")}</p>
          {project.links && (
            <div className="mt-2 flex flex-wrap gap-x-6">
              {project.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  draggable={false}
                  className="flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline-current"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function ProjectDeck() {
  const [order, setOrder] = useState(() => projects.map((_, i) => i));
  const controls = useRef(new Map<string, (direction: number) => void>());
  const top = projects[order[0]];

  const button =
    "flex min-h-12 items-center rounded-lg border-2 border-ink px-5 font-semibold hover:bg-ink hover:text-page";

  return (
    <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className="mx-auto h-[31rem] w-full max-w-[23.5rem] px-3 lg:order-2">
        <div className="relative size-full">
          {projects.map((project, i) => (
            <Card
              key={project.title}
              project={project}
              place={order.indexOf(i)}
              controls={controls}
              onSwiped={() =>
                setOrder((current) => [...current.filter((c) => c !== i), i])
              }
            />
          ))}
        </div>
      </div>

      <div>
        <p className="max-w-[34ch] text-xl leading-relaxed text-soft">
          Swipe a card away to see the next one, or pick a project here.
        </p>
        <ul className="mt-6">
          {projects.map((project, i) => {
            const current = order[0] === i;
            return (
              <li key={project.title} className="border-t border-rule last:border-b">
                <button
                  type="button"
                  aria-pressed={current}
                  onClick={() =>
                    setOrder((o) => [i, ...o.filter((c) => c !== i)])
                  }
                  className={`flex min-h-14 w-full items-center text-left text-xl font-bold transition-[padding] duration-200 hover:pl-3 ${
                    current ? "pl-3 text-link" : ""
                  }`}
                >
                  {project.title}
                </button>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => controls.current.get(top.title)?.(1)}
          className={`${button} mt-7`}
        >
          Next card
        </button>
        <p aria-live="polite" className="sr-only">
          Showing {top.title}
        </p>
      </div>
    </div>
  );
}
