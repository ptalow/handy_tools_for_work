"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { FeedbackItem } from "../data/feedback";

interface Props {
  filtered: FeedbackItem[];
}

function weekLabel(dateStr: string): string {
  const d = new Date(dateStr);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d);
  monday.setDate(diff);
  return monday.toISOString().slice(0, 10);
}

export default function TrendChart({ filtered }: Props) {
  const byWeek: Record<string, { negative: number; neutral: number; positive: number }> = {};

  for (const item of filtered) {
    const wk = weekLabel(item.date);
    if (!byWeek[wk]) byWeek[wk] = { negative: 0, neutral: 0, positive: 0 };
    byWeek[wk][item.sentiment]++;
  }

  const data = Object.entries(byWeek)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([week, counts]) => ({
      week: week.slice(5),
      ...counts,
    }));

  if (data.length < 2) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-center text-slate-400 text-sm h-40">
        Not enough data to show trend
      </div>
    );
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <h2 className="text-slate-100 font-semibold text-lg mb-4">
        Sentiment Trend (by week)
      </h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="week" tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 8,
              color: "#f1f5f9",
              fontSize: 13,
            }}
          />
          <Legend wrapperStyle={{ color: "#94a3b8", fontSize: 12 }} />
          <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: "#ef4444" }} name="Negative" />
          <Line type="monotone" dataKey="neutral" stroke="#64748b" strokeWidth={2} dot={{ r: 3, fill: "#64748b" }} name="Neutral" />
          <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: "#10b981" }} name="Positive" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
