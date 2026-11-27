"use client";

import { useState, type MouseEvent } from "react";
import { REVENUE, usd } from "@/lib/data";
import { Panel, PanelHeader, cx } from "./ui";

const W = 640;
const H = 260;
const PAD = { top: 16, right: 16, bottom: 28, left: 48 };
const RANGES = [6, 12] as const;

export function RevenueChart() {
  const [range, setRange] = useState<(typeof RANGES)[number]>(12);
  const [hover, setHover] = useState<number | null>(null);

  const data = REVENUE.slice(-range);
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 10000) * 10000;
  const x = (i: number) =>
    PAD.left + (i * (W - PAD.left - PAD.right)) / (data.length - 1);
  const y = (v: number) =>
    PAD.top + (1 - v / max) * (H - PAD.top - PAD.bottom);

  const line = data
    .map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(data.length - 1).toFixed(1)} ${H - PAD.bottom} L${x(0).toFixed(1)} ${H - PAD.bottom} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => max * t);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  const first = data[0].value;
  const last = data[data.length - 1].value;
  const growth = ((last - first) / first) * 100;

  function onMove(e: MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(
      ((px - PAD.left) / (W - PAD.left - PAD.right)) * (data.length - 1)
    );
    setHover(Math.min(data.length - 1, Math.max(0, i)));
  }

  const active = hover === null ? null : data[hover];

  return (
    <Panel className="p-5">
      <PanelHeader
        title="Revenue"
        subtitle={`${usd(total)} over the last ${range} months`}
        action={
          <div
            role="group"
            aria-label="Chart range"
            className="flex rounded-xl border border-white/10 bg-black p-1"
          >
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={range === r}
                onClick={() => {
                  setRange(r);
                  setHover(null);
                }}
                className={cx(
                  "h-7 cursor-pointer rounded-lg px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50",
                  range === r
                    ? "bg-white/[0.1] text-white"
                    : "text-white/45 hover:text-white"
                )}
              >
                {r}M
              </button>
            ))}
          </div>
        }
      />

      <p className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-medium tracking-tight tabular-nums">
          {usd(last)}
        </span>
        <span
          className={cx(
            "text-xs tabular-nums",
            growth >= 0 ? "text-emerald-400" : "text-red-300"
          )}
        >
          {growth >= 0 ? "+" : ""}
          {growth.toFixed(1)}% since {data[0].month}
        </span>
      </p>

      <div className="mt-4 overflow-x-auto">
        <div className="relative min-w-[520px]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`Monthly revenue from ${data[0].month} (${usd(first)}) to ${data[data.length - 1].month} (${usd(last)})`}
            onMouseMove={onMove}
            onMouseLeave={() => setHover(null)}
          >
            <defs>
              <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
              </linearGradient>
            </defs>

            {ticks.map((t) => (
              <g key={t}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={y(t)}
                  y2={y(t)}
                  stroke="white"
                  strokeOpacity="0.06"
                />
                <text
                  x={PAD.left - 10}
                  y={y(t) + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="white"
                  fillOpacity="0.35"
                >
                  {t === 0 ? "$0" : `$${t / 1000}k`}
                </text>
              </g>
            ))}

            <path d={area} fill="url(#revenue-fill)" />
            <path
              d={line}
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {data.map((d, i) => (
              <text
                key={d.month}
                x={x(i)}
                y={H - 8}
                textAnchor="middle"
                fontSize="11"
                fill="white"
                fillOpacity={hover === i ? 0.8 : 0.35}
              >
                {d.month}
              </text>
            ))}

            {hover !== null && active && (
              <g>
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="white"
                  strokeOpacity="0.15"
                  strokeDasharray="3 4"
                />
                <circle
                  cx={x(hover)}
                  cy={y(active.value)}
                  r="4.5"
                  fill="#0a0a12"
                  stroke="#a78bfa"
                  strokeWidth="2"
                />
              </g>
            )}
          </svg>

          {hover !== null && active && (
            <div
              className="pointer-events-none absolute rounded-lg border border-white/10 bg-black px-2.5 py-1.5 text-xs shadow-xl"
              style={{
                left: `${(x(hover) / W) * 100}%`,
                top: `${(y(active.value) / H) * 100}%`,
                transform: "translate(-50%, -140%)",
              }}
            >
              <span className="text-white/50">{active.month}: </span>
              <span className="font-medium tabular-nums">{usd(active.value)}</span>
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
}
