"use client";

import { useEffect, useMemo, useState } from "react";

type RunningLineItem = {
  id: string;
  text: string;
  href: string;
  isActive: boolean;
  sortOrder: number;
};

export default function RunningTicker() {
  const [items, setItems] = useState<RunningLineItem[]>([]);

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

  const activeItems = useMemo(
    () => items.filter((item) => item.isActive && item.text.trim()),
    [items]
  );

  if (!activeItems.length) return null;

  const messageLength = activeItems.reduce((sum, item) => sum + item.text.length, 0);
  const duration = Math.max(24, Math.min(58, 18 + messageLength * 0.12));

  return (
    <div className="container-page nx-running-line-wrap" aria-label="Latest NaukriExpress updates">
      <section className="nx-running-line">
        <div className="nx-running-line-label">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 10v4h4l10 5V5L7 10H3Z" />
            <path d="m7 14 2 6h4l-3-7M20 9l2-2M20 15l2 2" />
          </svg>
          <span>Latest Updates</span>
          <span className="nx-running-line-colon">:</span>
        </div>

        <div className="nx-running-line-viewport">
          <div className="nx-running-line-track" style={{ animationDuration: `${duration}s` }}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="nx-running-line-group"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {activeItems.map((item, index) => (
                  <span className="nx-running-line-item" key={`${copy}-${item.id}`}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_self"
                        tabIndex={copy === 1 ? -1 : 0}
                        aria-label={`${item.text} — open link`}
                        draggable={false}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="nx-running-line-unlinked" aria-label={item.text}>
                        {item.text}
                      </span>
                    )}
                    {index < activeItems.length - 1 && (
                      <span className="nx-running-line-separator" aria-hidden="true">|</span>
                    )}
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

                    <span className="nx-running-line-item" key={`${copy}-${item.id}`}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_self"
                          tabIndex={copy === 1 ? -1 : 0}
                          aria-label={`${item.text} — open link`}
                          draggable={false}
                        >
                          {item.text}
                        </a>
                      ) : (
                        <span className="nx-running-line-unlinked" aria-label={item.text}>
                          {item.text}
                        </span>
                      )}
                      {index < activeItems.length - 1 && (
                        <span className="nx-running-line-separator" aria-hidden="true">|</span>
                      )}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <span className="nx-running-line-end" aria-hidden="true">»</span>
      </section>
    </div>
  );
}
