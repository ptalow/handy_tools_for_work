"use client";

import { feedbackData, FeedbackItem } from "../data/feedback";

interface Props {
  filtered: FeedbackItem[];
}

export default function StatsBar({ filtered }: Props) {
  const total = feedbackData.length;
  const shown = filtered.length;
  const neg = filtered.filter((f) => f.sentiment === "negative").length;
  const pos = filtered.filter((f) => f.sentiment === "positive").length;
  const high = filtered.filter((f) => f.impact === "high").length;
  const totalUpvotes = filtered.reduce((acc, f) => acc + f.upvotes, 0);

  const stats = [
    { label: "Items shown", value: `${shown}/${total}`, color: "text-slate-200" },
    {
      label: "Negative sentiment",
      value: `${shown ? Math.round((neg / shown) * 100) : 0}%`,
      color: "text-red-400",
    },
    {
      label: "Positive sentiment",
      value: `${shown ? Math.round((pos / shown) * 100) : 0}%`,
      color: "text-emerald-400",
    },
    { label: "High-impact issues", value: String(high), color: "text-amber-400" },
    {
      label: "Total upvotes",
      value: totalUpvotes.toLocaleString(),
      color: "text-sky-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col gap-1"
        >
          <span className={`text-2xl font-bold tabular-nums ${s.color}`}>
            {s.value}
          </span>
          <span className="text-xs text-slate-400">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
