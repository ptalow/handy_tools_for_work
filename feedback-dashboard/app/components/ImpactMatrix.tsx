"use client";

import { CLUSTERS, CLUSTER_COLORS, FeedbackItem } from "../data/feedback";

interface Props {
  filtered: FeedbackItem[];
}

export default function ImpactMatrix({ filtered }: Props) {
  const rows = CLUSTERS.map((cluster) => {
    const items = filtered.filter((f) => f.cluster === cluster);
    const highImpact = items.filter((f) => f.impact === "high").length;
    const totalUpvotes = items.reduce((a, b) => a + b.upvotes, 0);
    const negPct = items.length
      ? Math.round(
          (items.filter((f) => f.sentiment === "negative").length / items.length) * 100
        )
      : 0;
    const volume = items.length;
    const score = highImpact * 30 + totalUpvotes * 0.5 + negPct * 0.8 + volume * 5;
    return {
      cluster,
      volume,
      highImpact,
      totalUpvotes,
      negPct,
      score: Math.round(score),
    };
  })
    .filter((r) => r.volume > 0)
    .sort((a, b) => b.score - a.score);

  const maxScore = rows[0]?.score ?? 1;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <h2 className="text-slate-100 font-semibold text-lg mb-4">
        Priority Matrix
        <span className="ml-2 text-xs font-normal text-slate-400">
          — where to focus next
        </span>
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 text-left border-b border-slate-700">
              <th className="pb-2 font-medium">#</th>
              <th className="pb-2 font-medium">Cluster</th>
              <th className="pb-2 font-medium text-right">Items</th>
              <th className="pb-2 font-medium text-right">High-impact</th>
              <th className="pb-2 font-medium text-right">Upvotes</th>
              <th className="pb-2 font-medium text-right">Neg %</th>
              <th className="pb-2 font-medium w-36">Priority</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.cluster}
                className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-2.5 pr-3 text-slate-500 font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </td>
                <td className="py-2.5 pr-3">
                  <span className="inline-flex items-center gap-2 text-slate-200 font-medium">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: CLUSTER_COLORS[row.cluster] }}
                    />
                    {row.cluster}
                  </span>
                </td>
                <td className="py-2.5 text-right text-slate-300 tabular-nums">
                  {row.volume}
                </td>
                <td className="py-2.5 text-right tabular-nums">
                  <span className={row.highImpact > 2 ? "text-red-400 font-semibold" : "text-slate-300"}>
                    {row.highImpact}
                  </span>
                </td>
                <td className="py-2.5 text-right text-slate-300 tabular-nums">
                  {row.totalUpvotes.toLocaleString()}
                </td>
                <td className="py-2.5 text-right tabular-nums">
                  <span
                    className={
                      row.negPct >= 70
                        ? "text-red-400"
                        : row.negPct >= 40
                        ? "text-amber-400"
                        : "text-emerald-400"
                    }
                  >
                    {row.negPct}%
                  </span>
                </td>
                <td className="py-2.5 pl-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-700 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(row.score / maxScore) * 100}%`,
                          backgroundColor: CLUSTER_COLORS[row.cluster],
                        }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 tabular-nums w-8 text-right">
                      {row.score}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 mt-3">
        Priority score = (high-impact x 30) + (upvotes x 0.5) + (neg% x 0.8) + (volume x 5)
      </p>
    </div>
  );
}
