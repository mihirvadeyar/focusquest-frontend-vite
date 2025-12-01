import React from "react";
import type { DailyTaskTotal } from "~/types/task";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export function WeeklyBarChart({ data }: { data?: DailyTaskTotal[] | null }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-6 text-center text-sm text-slate-500">No data for this period</div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
        <XAxis dataKey="date" className="text-xs" tick={{ fill: '#64748b' }} />
        <YAxis className="text-xs" tick={{ fill: '#64748b' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }}
        />
        
        <Bar dataKey="totalXp" name="XP" fill="#f59e0b" />
        <Bar dataKey="totalTasks" name="Tasks" fill="#22c55e" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default WeeklyBarChart;
