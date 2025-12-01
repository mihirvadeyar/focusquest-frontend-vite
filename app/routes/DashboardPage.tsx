import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { CheckCircle2, TrendingUp, Target, Clock, BarChart3 } from "lucide-react";
import { TasksChart } from "../components/TasksChart";
import { CategoryChart } from "../components/CategoryChart";
import { WeeklyProgress } from "../components/WeeklyProgress";
import { RecentTasks } from "../components/RecentTasks";
import { useAuth } from "../context/AuthContext";
import { createXpApiClient } from "../lib/axios";
import { useDailyTaskOverview } from "../hooks/useDailyTaskOverview";
import React from "react";

export default function Dashboard() {
  const { token } = useAuth();
  const api = React.useMemo(() => createXpApiClient(token), [token]);
  const { overview, thisWeek, lastWeek, todayTaskTotal, loading } = useDailyTaskOverview(api);


  const stats = [
    {
      title: "Today's XP",
      value: todayTaskTotal ? todayTaskTotal.totalXp : "0",
      change: "+8%",
      icon: CheckCircle2,
      trend: "up",
      description: "vs yesterday"
    },
    {
      title: "Weekly XP",
      value: thisWeek ? thisWeek.totalXp : "0",
      change: "+12%",
      icon: TrendingUp,
      trend: "up",
      description: "vs last week"
    },
    {
      title: "Tasks completed today",
      value: todayTaskTotal ? todayTaskTotal.totalTasks : "0",
      change: "+5%",
      icon: Target,
      trend: "up",
      description: "of weekly target"
    },
    {
      title: "Tasks completed this week",
      value: thisWeek ? thisWeek.totalTasks : "0",
      change: "-15%",
      icon: Clock,
      trend: "down",
      description: "faster than usual"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-slate-900">Task Completion Dashboard</h1>
          <p className="text-slate-600">Track your daily productivity and task completion metrics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm text-slate-600">{stat.title}</CardTitle>
                  <Icon className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-slate-900">{stat.value}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge 
                      variant={stat.trend === "up" ? "default" : "secondary"}
                      className={stat.trend === "up" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-blue-100 text-blue-700 hover:bg-blue-100"}
                    >
                      {stat.change}
                    </Badge>
                    <span className="text-xs text-slate-500">{stat.description}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border border-slate-200">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TasksChart thisWeek={thisWeek} lastWeek={lastWeek}/>
              <WeeklyProgress />
            </div>
            <RecentTasks />
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryChart />
              <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Category Breakdown</CardTitle>
                  <CardDescription>Task distribution by category this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Development", count: 28, color: "bg-blue-500", percentage: 40 },
                      { name: "Design", count: 18, color: "bg-purple-500", percentage: 26 },
                      { name: "Meetings", count: 14, color: "bg-green-500", percentage: 20 },
                      { name: "Documentation", count: 10, color: "bg-orange-500", percentage: 14 }
                    ].map((category) => (
                      <div key={category.name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-700">{category.name}</span>
                          <span className="text-slate-500">{category.count} tasks</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${category.color} rounded-full transition-all`}
                            style={{ width: `${category.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Monthly Trends
                </CardTitle>
                <CardDescription>Your task completion trends over the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">Best Day</p>
                    <p className="text-slate-900">Monday</p>
                    <p className="text-sm text-slate-500">Avg. 15 tasks</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">Most Productive Hour</p>
                    <p className="text-slate-900">9:00 - 10:00 AM</p>
                    <p className="text-sm text-slate-500">Peak performance</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">Completion Rate</p>
                    <p className="text-slate-900">92%</p>
                    <p className="text-sm text-slate-500">Tasks finished on time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <TasksChart />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
