import type { WeeklyTaskTotal } from "~/types/task";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import WeeklyBarChart from "./WeeklyBarChart";

export function TasksChart({ thisWeek, lastWeek }: { thisWeek?: WeeklyTaskTotal | null, lastWeek?: WeeklyTaskTotal | null }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle>Weekly Progress</CardTitle>
        <CardDescription>XP and tasks by day</CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="thisWeek" className="space-y-4">
          <TabsList className="bg-white border border-slate-200">
            <TabsTrigger value="thisWeek">This Week</TabsTrigger>
            <TabsTrigger value="lastWeek">Last Week</TabsTrigger>
          </TabsList>

          <TabsContent value="thisWeek">
            <WeeklyBarChart data={thisWeek?.dailyTaskTotals} />
          </TabsContent>

          <TabsContent value="lastWeek">
            <WeeklyBarChart data={lastWeek?.dailyTaskTotals} />
          </TabsContent>
        </Tabs>

        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span className="text-xs text-slate-600">Tasks</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-amber-500" />
            <span className="text-xs text-slate-600">XP</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TasksChart;