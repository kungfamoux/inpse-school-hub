import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import globeMap from "@/assets/hero/globe-map.webp";
import type { HeroPalette, HeroScene } from "@/components/hero3d/scene";
import { BadgeFrame } from "@/components/site/BadgeFrame";
import { SchoolObject, schoolObjects } from "@/components/site/SchoolObject";
import { cn } from "@/lib/utils";

const LETTER_FONT = "Bree Serif";

/** The live scene is for screens with a mouse and enough power; everyone else keeps the pictures. */
function canRun3D() {
  const matches = (query: string) => window.matchMedia(query).matches;
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return (
    matches("(min-width: 768px) and (hover: hover) and (pointer: fine)") &&
    !matches("(prefers-reduced-motion: reduce)") &&
    !device.connection?.saveData &&
    (device.deviceMemory ?? 8) >= 4 &&
    (navigator.hardwareConcurrency || 8) >= 4
  );
}

/** Reads the theme tokens as plain rgb, which is what the 3D library understands. */
function readPalette(): HeroPalette {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => {
    if (!ctx) return "rgb(255, 255, 255)";
    ctx.fillStyle = styles.getPropertyValue(name).trim();
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgb(${r}, ${g}, ${b})`;
  };
  return {
    navy: token("--primary"),
    sky: token("--secondary"),
    skyDeep: token("--badge-ring"),
    accent: token("--accent"),
    paper: token("--card"),
    wood: token("--wood"),
    metal: token("--metal"),
  };
}

const whenIdle = (run: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(run, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(run, 600);
  return () => clearTimeout(id);
};

/** The photo badge with school objects around it: still pictures first, live 3D where it fits. */
export function HeroVisual({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"pictures" | "loading" | "live">("pictures");

  useEffect(() => {
    if (!canRun3D()) return;
    return whenIdle(() => setMode((current) => (current === "pictures" ? "loading" : current)));
  }, []);

  const wantsCanvas = mode !== "pictures";
  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!wantsCanvas || !frame || !canvas) return;

    let scene: HeroScene | undefined;
    let cancelled = false;
    let onScreen = true;
    const cleanups: Array<() => void> = [];

    const sync = () => {
      if (onScreen && !document.hidden) scene?.start();
      else scene?.stop();
    };

    const begin = async () => {
      const [{ createHeroScene }] = await Promise.all([
        import("@/components/hero3d/scene"),
        document.fonts.load(`190px "${LETTER_FONT}"`),
      ]);
      if (cancelled) return;
      const created = createHeroScene({
        canvas,
        palette: readPalette(),
        globeMapUrl: globeMap,
        letterFont: LETTER_FONT,
        onSlow: () => setMode("pictures"),
      });
      scene = created;
      await created.ready;
      if (cancelled) return;

      const resizer = new ResizeObserver(() => {
        created.resize(frame.clientWidth);
        created.render();
      });
      resizer.observe(frame);

      const watcher = new IntersectionObserver(([entry]) => {
        onScreen = entry?.isIntersecting ?? true;
        sync();
      });
      watcher.observe(frame);

      const move = (event: PointerEvent) => {
        const box = frame.getBoundingClientRect();
        created.setPointer(
          ((event.clientX - box.left) / box.width) * 2 - 1,
          1 - ((event.clientY - box.top) / box.height) * 2,
          true,
        );
      };
      const leave = () => created.setPointer(0, 0, false);
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", sync);
      cleanups.push(
        () => resizer.disconnect(),
        () => watcher.disconnect(),
        () => window.removeEventListener("pointermove", move),
        () => document.documentElement.removeEventListener("pointerleave", leave),
        () => document.removeEventListener("visibilitychange", sync),
      );

      created.resize(frame.clientWidth);
      created.render();
      sync();
      setMode("live");
    };

    // Without WebGL, or if a file fails to load, the pictures simply stay.
    begin().catch(() => {
      if (!cancelled) setMode("pictures");
    });

    return () => {
      cancelled = true;
      for (const clean of cleanups) clean();
      scene?.dispose();
    };
  }, [wantsCanvas]);

  const live = mode === "live";
  const layer = (name: string) =>
    schoolObjects
      .filter((object) => object.layer === name)
      .map((object, index) => (
        <SchoolObject
          key={object.key}
          name={object.key}
          style={
            {
              left: `${object.left}%`,
              top: `${object.top}%`,
              width: `${object.size}%`,
              "--delay": `${index * -1.3}s`,
            } as CSSProperties
          }
        />
      ));

  return (
    <div ref={frameRef} data-hero={mode} className="relative aspect-square">
      <div className={cn("absolute inset-0", live && "invisible")}>{layer("back")}</div>
      <BadgeFrame className="absolute inset-[19%]">{children}</BadgeFrame>
      <div className={cn("absolute inset-0", live && "invisible")}>{layer("front")}</div>
      {wantsCanvas ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 size-full", !live && "invisible")}
        />
      ) : null}
    </div>
  );
}
