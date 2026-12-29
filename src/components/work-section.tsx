"use client";

import * as React from "react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

const HANDOFF = 0.14;
const VH_PER_ITEM = 52;
const HANDOFF_VH = 85;

export function WorkSection({
  items,
  thresholdHtml,
}: {
  items: WorksWheelItem[];
  thresholdHtml: string;
}) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const thresholdRef = React.useRef<HTMLDivElement>(null);
  const wheelLayerRef = React.useRef<HTMLDivElement>(null);
  const turnRef = React.useRef(0);

  const maxTurn = Math.max(items.length, 1);
  const scrollExtraVh = Math.round(HANDOFF_VH + maxTurn * VH_PER_ITEM);

  const scrollToTurn = React.useCallback(
    (nextTurn: number) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      const sectionTop = rect.top + window.scrollY;
      const p = HANDOFF + (clamp(nextTurn, 0, maxTurn) / maxTurn) * (1 - HANDOFF);
      window.scrollTo({
        top: sectionTop + p * maxScroll,
        behavior: "smooth",
      });
    },
    [maxTurn],
  );

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / maxScroll, 0, 1);

      let thresholdOpacity = 1;
      let thresholdScale = 1;
      let wheelOpacity = 0;
      let nextTurn = 0;

      if (p <= HANDOFF) {
        const intro = p / HANDOFF;
        thresholdOpacity = 1 - intro * 0.9;
        thresholdScale = 1 - intro * 0.04;
        wheelOpacity = clamp((intro - 0.15) / 0.85, 0, 1);
        nextTurn = 0;
      } else {
        thresholdOpacity = 0.1;
        thresholdScale = 0.96;
        wheelOpacity = 1;
        nextTurn = ((p - HANDOFF) / (1 - HANDOFF)) * maxTurn;
      }

      turnRef.current = nextTurn;

      if (thresholdRef.current) {
        thresholdRef.current.style.opacity = thresholdOpacity.toFixed(3);
        thresholdRef.current.style.transform = `scale(${thresholdScale.toFixed(4)})`;
        thresholdRef.current.classList.toggle("is-dimmed", wheelOpacity > 0.2);
      }
      if (wheelLayerRef.current) {
        wheelLayerRef.current.style.opacity = wheelOpacity.toFixed(3);
        wheelLayerRef.current.style.pointerEvents =
          wheelOpacity > 0.2 ? "auto" : "none";
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [maxTurn]);

  return (
    <section
      ref={sectionRef}
      className="work work-scroll-track scene"
      id="work"
      style={{ height: `calc(100svh + ${scrollExtraVh}svh)` }}
    >
      <div
        id="work-gallery"
        className="work-wheel-anchor"
        aria-hidden="true"
        style={{ top: `${HANDOFF * (scrollExtraVh / (100 + scrollExtraVh)) * 100}%` }}
      />
      <div className="work-sticky">
        <div
          ref={thresholdRef}
          className="work-threshold"
          data-inview=""
          dangerouslySetInnerHTML={{ __html: thresholdHtml }}
        />
        <div
          ref={wheelLayerRef}
          className="work-wheel-layer"
          aria-label="All projects"
        >
          <WorksWheel
            items={items}
            label="Works '26"
            action="View"
            turnRef={turnRef}
            onRequestTurn={scrollToTurn}
          />
        </div>
      </div>
    </section>
  );
}
