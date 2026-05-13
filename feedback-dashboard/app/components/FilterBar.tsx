"use client";

import { Search, X } from "lucide-react";
import { CLUSTERS, Cluster, SOURCES, Source, Sentiment } from "../data/feedback";

interface Props {
  search: string;
  onSearch: (v: string) => void;
  sentiment: Sentiment | "all";
  onSentiment: (v: Sentiment | "all") => void;
  impact: "all" | "high" | "medium" | "low";
  onImpact: (v: "all" | "high" | "medium" | "low") => void;
  cluster: Cluster | "all";
  onCluster: (v: Cluster | "all") => void;
  source: Source | "all";
  onSource: (v: Source | "all") => void;
  onReset: () => void;
}

const sentimentOpts: Array<{ value: Sentiment | "all"; label: string; color: string }> = [
  { value: "all", label: "All", color: "bg-slate-700 text-slate-200" },
  { value: "negative", label: "Negative", color: "bg-red-500/20 text-red-300" },
  { value: "neutral", label: "Neutral", color: "bg-slate-500/20 text-slate-300" },
  { value: "positive", label: "Positive", color: "bg-emerald-500/20 text-emerald-300" },
];

const impactOpts: Array<{ value: "all" | "high" | "medium" | "low"; label: string }> = [
  { value: "all", label: "All impact" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function FilterBar({
  search, onSearch, sentiment, onSentiment, impact, onImpact,
  cluster, onCluster, source, onSource, onReset,
}: Props) {
  const hasFilter = search || sentiment !== "all" || impact !== "all" || cluster !== "all" || source !== "all";

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-center">
      <div className="relative flex-1 min-w-48">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search feedback..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
        />
        {search && (
          <button onClick={() => onSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
            <X size={13} />
          </button>
        )}
      </div>

      <div className="flex gap-1.5">
        {sentimentOpts.map((o) => (
          <button
            key={o.value}
            onClick={() => onSentiment(o.value)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
              sentiment === o.value ? o.color + " ring-1 ring-white/20" : "bg-slate-700/40 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <select
        value={impact}
        onChange={(e) => onImpact(e.target.value as any)}
        className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
      >
        {impactOpts.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={cluster}
        onChange={(e) => onCluster(e.target.value as any)}
        className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 max-w-52"
      >
        <option value="all">All clusters</option>
        {CLUSTERS.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={source}
        onChange={(e) => onSource(e.target.value as any)}
        className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
      >
        <option value="all">All sources</option>
        {SOURCES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      {hasFilter && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-700/40 hover:bg-slate-700 px-3 py-2 rounded-lg transition-colors"
        >
          <X size={12} />
          Reset
        </button>
      )}
    </div>
  );
}
