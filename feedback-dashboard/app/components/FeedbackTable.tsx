"use client";

import { useState } from "react";
import { FeedbackItem, Sentiment, CLUSTER_COLORS, SOURCE_COLORS } from "../data/feedback";
import { ExternalLink, ChevronDown, ChevronUp, ThumbsUp } from "lucide-react";

interface Props {
  items: FeedbackItem[];
}

const sentimentBadge: Record<Sentiment, string> = {
  negative: "bg-red-500/20 text-red-300 border border-red-500/30",
  neutral: "bg-slate-500/20 text-slate-300 border border-slate-500/30",
  positive: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
};

const impactBadge: Record<string, string> = {
  high: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  medium: "bg-sky-500/20 text-sky-300 border border-sky-500/30",
  low: "bg-slate-500/20 text-slate-400 border border-slate-500/30",
};

type SortKey = "date" | "upvotes" | "impact";
type SortDir = "asc" | "desc";
const impactOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };

export default function FeedbackTable({ items }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("upvotes");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expanded, setExpanded] = useState<string | null>(null);

  const sorted = [...items].sort((a, b) => {
    let cmp = 0;
    if (sortKey === "date") cmp = a.date.localeCompare(b.date);
    else if (sortKey === "upvotes") cmp = a.upvotes - b.upvotes;
    else cmp = impactOrder[a.impact] - impactOrder[b.impact];
    return sortDir === "desc" ? -cmp : cmp;
  });

  const toggle = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ChevronDown size={12} className="text-slate-600" />;
    return sortDir === "desc"
      ? <ChevronDown size={12} className="text-sky-400" />
      : <ChevronUp size={12} className="text-sky-400" />;
  };

  if (items.length === 0) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-10 text-center text-slate-400">
        No feedback matches the current filters.
      </div>
    );
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
      <div className="p-5 border-b border-slate-700 flex items-center justify-between">
        <h2 className="text-slate-100 font-semibold text-lg">
          Feedback Items
          <span className="ml-2 text-sm font-normal text-slate-400">({items.length} items)</span>
        </h2>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          Sort by:
          {(["upvotes", "date", "impact"] as SortKey[]).map((k) => (
            <button
              key={k}
              onClick={() => toggle(k)}
              className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                sortKey === k ? "bg-slate-700 text-sky-400" : "hover:bg-slate-700/50 text-slate-400"
              }`}
            >
              {k.charAt(0).toUpperCase() + k.slice(1)}
              <SortIcon k={k} />
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-slate-700/60">
        {sorted.map((item) => (
          <div key={item.id} className="hover:bg-slate-700/20 transition-colors">
            <button
              className="w-full text-left px-5 py-4"
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
            >
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center text-slate-400 min-w-[40px] mt-0.5">
                  <ThumbsUp size={13} />
                  <span className="text-xs font-bold tabular-nums text-slate-300 mt-0.5">{item.upvotes}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: SOURCE_COLORS[item.source] + "33",
                        color: SOURCE_COLORS[item.source],
                        border: `1px solid ${SOURCE_COLORS[item.source]}44`,
                      }}
                    >
                      {item.source}
                    </span>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: CLUSTER_COLORS[item.cluster] + "33",
                        color: CLUSTER_COLORS[item.cluster],
                        border: `1px solid ${CLUSTER_COLORS[item.cluster]}44`,
                      }}
                    >
                      {item.cluster}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sentimentBadge[item.sentiment]}`}>
                      {item.sentiment}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${impactBadge[item.impact]}`}>
                      {item.impact} impact
                    </span>
                    <span className="text-[10px] text-slate-500 ml-auto">{item.date}</span>
                  </div>
                  <p className="text-slate-200 font-medium leading-snug">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.author}</p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-slate-500 flex-shrink-0 mt-1 transition-transform duration-200 ${expanded === item.id ? "rotate-180" : ""}`}
                />
              </div>
            </button>

            {expanded === item.id && (
              <div className="px-5 pb-5 pt-1 ml-[52px]">
                <p className="text-slate-300 text-sm leading-relaxed bg-slate-900/60 rounded-lg p-4 border border-slate-700/60">
                  {item.body}
                </p>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 text-xs mt-3 underline underline-offset-2"
                  >
                    <ExternalLink size={12} />
                    View original
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
