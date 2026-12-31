"use client";

import { useReducedMotion } from "framer-motion";

const nodes = [
  { id: "ai", label: "AI", x: 78, y: 22 },
  { id: "data", label: "Data", x: 28, y: 30 },
  { id: "cloud", label: "Cloud", x: 82, y: 58 },
  { id: "apps", label: "Applications", x: 22, y: 68 },
  { id: "biz", label: "Business", x: 52, y: 84 },
];

const edges = [
  ["data", "ai"],
  ["data", "apps"],
  ["ai", "cloud"],
  ["apps", "cloud"],
  ["apps", "biz"],
  ["cloud", "biz"],
  ["data", "biz"],
] as const;

export function HeroVisual() {
  const reduce = useReducedMotion();
  const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]));

  return (
    <div
      className="hero-visual relative w-full overflow-hidden rounded-xl"
      style={{
        border: "1px solid rgba(255, 255, 255, 0.28)",
        background:
          "radial-gradient(ellipse 78% 72% at 50% 42%, rgba(255, 255, 255, 0.97) 0%, rgba(244, 247, 252, 0.92) 42%, rgba(214, 221, 236, 0.62) 70%, rgba(109, 122, 190, 0.34) 100%)",
        boxShadow: "0 0 48px rgba(255, 255, 255, 0.12), 0 24px 56px rgba(16, 20, 95, 0.2)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="relative aspect-square w-full">
        <div
          className="hero-visual-grid absolute inset-0"
          style={{
            opacity: 0.7,
            backgroundImage:
              "linear-gradient(to right, rgba(16,20,95,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,20,95,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 74% 70% at 50% 44%, #000 42%, transparent 100%)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(16,20,95,0.08),transparent_38%)]" />
        <svg viewBox="8 11 83 79" className="absolute inset-0 h-full w-full" aria-hidden>
          {edges.map(([from, to]) => {
            const a = nodeMap[from];
            const b = nodeMap[to];
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="rgba(16, 20, 95, 0.28)"
                strokeWidth="0.28"
              />
            );
          })}
          {!reduce
            ? edges.map(([from, to], index) => {
                const a = nodeMap[from];
                const b = nodeMap[to];
                return (
                  <circle key={`pulse-${from}-${to}`} r="0.55" fill="#10145f">
                    <animateMotion
                      dur={`${6 + index}s`}
                      repeatCount="indefinite"
                      path={`M${a.x},${a.y} L${b.x},${b.y}`}
                    />
                  </circle>
                );
              })
            : null}
          {nodes.map((node) => (
            <g key={node.id}>
              <circle cx={node.x} cy={node.y} r="2.1" fill="#10145f" opacity="0.16" />
              <circle cx={node.x} cy={node.y} r="1.15" fill="#10145f" />
              <text
                x={node.x}
                y={node.y - 3.6}
                textAnchor="middle"
                fill="#3a4d66"
                fontSize="3.1"
                fontFamily="var(--font-display), sans-serif"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div
        className="hero-visual-caption relative px-5 py-4"
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.45)",
          background: "linear-gradient(180deg, rgba(255, 255, 255, 0.55), rgba(236, 241, 248, 0.42))",
        }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-bright">
          Connected delivery
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          AI, data, cloud, and apps planned together so they work as one system.
        </p>
      </div>
    </div>
  );
}
