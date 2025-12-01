import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", completed: 8, pending: 2 },
  { day: "Tue", completed: 12, pending: 3 },
  { day: "Wed", completed: 10, pending: 1 },
  { day: "Thu", completed: 15, pending: 4 },
  { day: "Fri", completed: 11, pending: 2 },
  { day: "Sat", completed: 6, pending: 1 },
  { day: "Sun", completed: 7, pending: 0 }
];

export function WeeklyProgress() {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle>Weekly Progress</CardTitle>
        <CardDescription>Completed vs Pending tasks this week</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
            <XAxis 
              dataKey="day" 
              className="text-xs"
              tick={{ fill: '#64748b' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: '#64748b' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Bar dataKey="completed" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span className="text-xs text-slate-600">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-amber-500" />
            <span className="text-xs text-slate-600">Pending</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}