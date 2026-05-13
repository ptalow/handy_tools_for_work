"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { SOURCES, SOURCE_COLORS, FeedbackItem } from "../data/feedback";

interface Props {
  filtered: FeedbackItem[];
  onSourceClick: (source: string | null) => void;
  activeSource: string | null;
}

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) => {
  if (percent < 0.06) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SourceChart({
  filtered,
  onSourceClick,
  activeSource,
}: Props) {
  const data = SOURCES.map((source) => ({
    name: source,
    value: filtered.filter((f) => f.source === source).length,
    color: SOURCE_COLORS[source],
  })).filter((d) => d.value > 0);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-slate-100 font-semibold text-lg">
          Feedback by Source
        </h2>
        {activeSource && (
          <button
            onClick={() => onSourceClick(null)}
            className="text-xs text-sky-400 hover:text-sky-300 underline underline-offset-2"
          >
            Clear filter
          </button>
        )}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={90}
            dataKey="value"
            onClick={(entry) =>
              onSourceClick(activeSource === entry.name ? null : (entry.name ?? null))
            }
            style={{ cursor: "pointer" }}
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={entry.color}
                opacity={
                  activeSource && activeSource !== entry.name ? 0.3 : 1
                }
                stroke={activeSource === entry.name ? "#fff" : "transparent"}
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 8,
              color: "#f1f5f9",
              fontSize: 13,
            }}
          />
          <Legend
            wrapperStyle={{ color: "#94a3b8", fontSize: 11 }}
            onClick={(e) =>
              onSourceClick(activeSource === e.value ? null : (e.value as string))
            }
          />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-xs text-slate-500 mt-1 text-center">
        Click a slice to filter
      </p>
    </div>
  );
}
