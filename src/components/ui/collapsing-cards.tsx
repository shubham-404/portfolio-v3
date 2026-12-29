"use client";

import * as React from "react";

export type CollapsingCard = {
  idx: number;
  wordmark: string;
  title: string;
  img: string;
  href?: string;
};

const ArrowIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export function CollapsingCards({ cards }: { cards: CollapsingCard[] }) {
  const [activeIdx, setActiveIdx] = React.useState(cards[0]?.idx ?? 1);
  const total = String(cards.length).padStart(2, "0");

  return (
    <div className="cc-cards" role="list" aria-label="Top projects">
      {cards.map((c) => {
        const isActive = activeIdx === c.idx;
        return (
          <div
            key={c.idx}
            role="listitem"
            className={`cc-card ${isActive ? "active" : ""}`}
            onMouseEnter={() => setActiveIdx(c.idx)}
            onClick={() => setActiveIdx(c.idx)}
          >
            <div
              className="cc-img"
              style={{ backgroundImage: `url('${c.img}')` }}
            />
            <div className="cc-v-title" aria-hidden={isActive}>
              {c.wordmark}
            </div>
            <div className="cc-content">
              <div className="cc-idx">
                {String(c.idx).padStart(2, "0")} / {total}
              </div>
              <div className="cc-meta">
                <div className="cc-title">{c.title}</div>
                {c.href ? (
                  <a
                    href={c.href}
                    className="cc-cta"
                    data-cursor="Open"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View {ArrowIcon}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CollapsingCards;
