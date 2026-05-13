"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CLUSTERS, FeedbackItem } from "../data/feedback";

interface Props {
  filtered: FeedbackItem[];
  onClusterClick: (cluster: string | null) => void;
  activeCluster: string | null;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-600 rounded-lg p-3 shadow-xl text-sm">
        <p className="font-semibold text-slate-100 mb-2">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.fill ?? p.color }} className="flex gap-2">
            <span className="text-slate-400">{p.name}:</span>
            <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ClusterChart({
  filtered,
  onClusterClick,
  activeCluster,
}: Props) {
  const data = CLUSTERS.map((cluster) => {
    const items = filtered.filter((f) => f.cluster === cluster);
    return {
      cluster: cluster.split(" & ")[0],
      fullCluster: cluster,
      negative: items.filter((f) => f.sentiment === "negative").length,
      neutral: items.filter((f) => f.sentiment === "neutral").length,
      positive: items.filter((f) => f.sentiment === "positive").length,
      total: items.length,
      upvotes: items.reduce((a, b) => a + b.upvotes, 0),
    };
  }).sort((a, b) => b.total - a.total);

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const handleBarClick = (barData: any) => {
    if (!barData) return;
    const fullCluster = barData.fullCluster as string;
    onClusterClick(activeCluster === fullCluster ? null : fullCluster);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-slate-100 font-semibold text-lg">
          Feedback by Cluster
        </h2>
        {activeCluster && (
          <button
            onClick={() => onClusterClick(null)}
            className="text-xs text-sky-400 hover:text-sky-300 underline underline-offset-2"
          >
            Clear filter
          </button>
        )}
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 0, right: 0, left: -20, bottom: 60 }}
          style={{ cursor: "pointer" }}
        >
          <XAxis
            dataKey="cluster"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ color: "#94a3b8", fontSize: 12, paddingTop: 8 }}
          />
          <Bar
            dataKey="negative"
            stackId="a"
            fill="#ef4444"
            name="Negative"
            radius={[0, 0, 0, 0]}
            onClick={handleBarClick}
          />
          <Bar
            dataKey="neutral"
            stackId="a"
            fill="#64748b"
            name="Neutral"
            radius={[0, 0, 0, 0]}
            onClick={handleBarClick}
          />
          <Bar
            dataKey="positive"
            stackId="a"
            fill="#10b981"
            name="Positive"
            radius={[4, 4, 0, 0]}
            onClick={handleBarClick}
          />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-slate-500 mt-1 text-center">
        Click a bar to filter the table by cluster
      </p>
    </div>
  );
}
