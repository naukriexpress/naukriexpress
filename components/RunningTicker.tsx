"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type RunningLineItem = {
  id: string;
  text: string;
  href: string;
  isActive: boolean;
  sortOrder: number;
};

export default function RunningTicker() {
  const [items, setItems] = useState<RunningLineItem[]>([]);
  const [copies, setCopies] = useState(2);
  const [duration, setDuration] = useState(18);
  const [stickyTop, setStickyTop] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    async function loadTicker() {
      try {
        const response = await fetch("/api/ticker", { cache: "no-store" });
        if (!response.ok) return;
        const data = await response.json();
        if (active && Array.isArray(data.items)) {
          setItems(data.items.filter((item: RunningLineItem) =>
            item &&
            typeof item.id === "string" &&
            typeof item.text === "string" &&
            typeof item.href === "string"
          ));
        }
      } catch (error) {
        console.error("Unable to load running line:", error);
      }
    }

    loadTicker();
    const interval = window.setInterval(loadTicker, 30000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  // Keep the ticker pinned immediately below the site's sticky header while the page scrolls.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header-shell");
    if (!header) return;

    let frame = 0;
    const measureHeader = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setStickyTop(Math.ceil(header.getBoundingClientRect().height));
      });
    };

    measureHeader();
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(measureHeader)
      : null;
    observer?.observe(header);
    window.addEventListener("resize", measureHeader);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measureHeader);
    };
  }, []);

  const activeItems = useMemo(
    () => items.filter((item) => item.isActive && item.text.trim()),
    [items]
  );

  const messageLength = activeItems.reduce((sum, item) => sum + item.text.length, 0);

  useEffect(() => {
    if (!activeItems.length) return;

    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) return;

    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportWidth = viewport.clientWidth;
        const baseSequenceWidth = group.scrollWidth / Math.max(copies, 1);

        if (viewportWidth > 0 && baseSequenceWidth > 0) {
          // Repeat short sequences enough times to fill the viewport, even for one message.
          const requiredCopies = Math.max(
            2,
            Math.min(40, Math.ceil((viewportWidth + 36) / baseSequenceWidth) + 1)
          );
          setCopies((current) => current === requiredCopies ? current : requiredCopies);

          // Keep a consistent pixel speed regardless of how many messages are present.
          const nextDuration = Math.max(12, Math.min(60, baseSequenceWidth * requiredCopies / 55));
          setDuration((current) => Math.abs(current - nextDuration) < 0.5 ? current : nextDuration);
        }
      });
    };

    measure();
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(measure)
      : null;

    observer?.observe(viewport);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [activeItems.length, messageLength, copies]);

  if (!activeItems.length) return null;

  const repeatedItems = Array.from({ length: copies }, (_, copyIndex) =>
    activeItems.map((item, index) => ({
      ...item,
      repeatKey: String(copyIndex) + "-" + String(index) + "-" + item.id,
    }))
  ).flat();

  return (
    <div className="container-page nx-running-line-wrap" aria-label="Latest NaukriExpress updates" style={{ ["--nx-running-sticky-top" as any]: String(stickyTop) + "px" }}>
      <section className="nx-running-line">
        <div className="nx-running-line-label">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 10v4h4l10 5V5L7 10H3Z" />
            <path d="m7 14 2 6h4l-3-7M20 9l2-2M20 15l2 2" />
          </svg>
          <span>Latest Updates</span>
          <span className="nx-running-line-colon">:</span>
        </div>

        <div className="nx-running-line-viewport" ref={viewportRef}>
          <div className="nx-running-line-track" style={{ ["--nx-running-duration" as any]: String(duration) + "s" }}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                ref={copy === 0 ? groupRef : undefined}
                className="nx-running-line-group"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {repeatedItems.map((item) => (
                  <span className="nx-running-line-item" key={String(copy) + "-" + item.repeatKey}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_self"
                        tabIndex={copy === 1 ? -1 : 0}
                        aria-label={item.text + " — open link"}
                        draggable={false}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="nx-running-line-unlinked" aria-label={item.text}>
                        {item.text}
                      </span>
                    )}
                    <span className="nx-running-line-separator" aria-hidden="true">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <span className="nx-running-line-end" aria-hidden="true">»</span>
      </section>
    </div>
  );
}
