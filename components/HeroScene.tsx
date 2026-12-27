"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import IconGcp from "./logos/IconGcp";
import IconJs from "./logos/IconJs";
import IconNext from "./logos/IconNext";
import IconReact from "./logos/IconReact";
import IconTailwind from "./logos/IconTailwind";
import IconThreeJs from "./logos/IconThreeJs";
import IconTs from "./logos/IconTs";
import { useReducedMotion } from "./useReducedMotion";

type Logo = {
  name: string;
  Icon: (props: { hovered?: boolean }) => React.ReactNode;
  /** 0 is far away: small, slow. 1 is close: large, fast. */
  depth: number;
  tilt: number;
  /** [left, top] in percent, on small and large screens. */
  small: [number, number];
  large: [number, number];
};

const logos: Logo[] = [
  { name: "react", Icon: IconReact, depth: 1, tilt: -8, small: [66, 61], large: [80, 25] },
  { name: "ts", Icon: IconTs, depth: 0.75, tilt: 7, small: [12, 64], large: [64, 56] },
  { name: "next", Icon: IconNext, depth: 0.5, tilt: 10, small: [42, 72], large: [90, 47] },
  { name: "tailwind", Icon: IconTailwind, depth: 0.35, tilt: -6, small: [80, 77], large: [74, 7] },
  { name: "three", Icon: IconThreeJs, depth: 0.65, tilt: -12, small: [8, 82], large: [80, 68] },
  { name: "js", Icon: IconJs, depth: 0.2, tilt: 9, small: [36, 60], large: [91, 9] },
  { name: "gcp", Icon: IconGcp, depth: 0.25, tilt: -5, small: [58, 85], large: [48, 74] },
];

function FloatingLogo({
  logo,
  scrollY,
  pointerX,
  pointerY,
  still,
  bounds,
}: {
  logo: Logo;
  scrollY: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  still: boolean;
  bounds: React.RefObject<HTMLElement | null>;
}) {
  const { Icon, depth, tilt, small, large } = logo;
  const x = useTransform(() => (still ? 0 : pointerX.get() * depth * -50));
  const y = useTransform(() =>
    still ? 0 : pointerY.get() * depth * -36 - scrollY.get() * depth * 0.55,
  );

  return (
    <motion.div
      style={
        {
          x,
          y,
          zIndex: Math.round(depth * 10),
          "--sx": `${small[0]}%`,
          "--sy": `${small[1]}%`,
          "--lx": `${large[0]}%`,
          "--ly": `${large[1]}%`,
          "--size": `${2.75 + depth * 1.5}rem`,
          "--size-lg": `${3.75 + depth * 3}rem`,
        } as React.ComponentProps<typeof motion.div>["style"]
      }
      className="absolute left-[var(--sx)] top-[var(--sy)] size-[var(--size)] lg:left-[var(--lx)] lg:top-[var(--ly)] lg:size-[var(--size-lg)]"
    >
      <motion.div
        drag
        dragConstraints={bounds}
        dragElastic={0.2}
        dragTransition={{ power: 0.12, timeConstant: 160 }}
        initial={{ rotate: tilt }}
        whileHover={{ scale: 1.12, rotate: 0 }}
        whileDrag={{ scale: 1.2, rotate: tilt * -2 }}
        className="pointer-events-auto flex size-full cursor-grab items-center justify-center rounded-[22%] bg-white p-[18%] shadow-[0_10px_24px_-8px_rgb(16_37_46/0.4)] active:cursor-grabbing [&_svg]:pointer-events-none [&_svg]:size-full"
      >
        <Icon hovered />
      </motion.div>
    </motion.div>
  );
}

export default function HeroScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const pointerY = useSpring(rawY, { stiffness: 90, damping: 20 });

  // The text leaves ahead of the slopes, so they don't cover the links.
  const textY = useTransform(() => (still ? 0 : scrollY.get() * -0.15));
  const farY = useTransform(() => (still ? 0 : scrollY.get() * -0.08));
  const midY = useTransform(() => (still ? 0 : scrollY.get() * -0.2));
  const nearY = useTransform(() => (still ? 0 : scrollY.get() * -0.35));

  return (
    <section
      ref={ref}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        rawX.set((event.clientX - box.left) / box.width - 0.5);
        rawY.set((event.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className="relative flex min-h-[max(46rem,calc(100svh-4rem))] overflow-clip sm:min-h-[max(56rem,calc(100svh-4rem))] lg:min-h-[max(44rem,calc(100svh-4rem))]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Each slope is taller than it looks, so rising never shows a gap. */}
        <motion.div
          style={{ y: farY }}
          className="absolute inset-x-0 -bottom-[60vh] h-[92vh] bg-slope-far [clip-path:polygon(0_0,100%_26vh,100%_100%,0_100%)]"
        />
        <motion.div
          style={{ y: midY }}
          className="absolute inset-x-0 -bottom-[60vh] h-[84vh] bg-coral [clip-path:polygon(0_22vh,100%_0,100%_100%,0_100%)]"
        />
        <motion.div
          style={{ y: nearY }}
          className="absolute inset-x-0 -bottom-[60vh] h-[73vh] bg-deep [clip-path:polygon(0_0,100%_11vh,100%_100%,0_100%)]"
        />
      </div>

      <motion.div style={{ y: textY }} className="relative z-[5] w-full">
        {children}
      </motion.div>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-[6]">
        {logos.map((logo) => (
          <FloatingLogo
            key={logo.name}
            logo={logo}
            scrollY={scrollY}
            pointerX={pointerX}
            pointerY={pointerY}
            still={still}
            bounds={ref}
          />
        ))}
      </div>
    </section>
  );
}
