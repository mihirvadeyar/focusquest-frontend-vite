import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, Circle } from "lucide-react";

const recentTasks = [
  { id: 1, title: "Design new landing page", category: "Design", status: "completed", time: "2h ago" },
  { id: 2, title: "Review pull requests", category: "Development", status: "completed", time: "3h ago" },
  { id: 3, title: "Team standup meeting", category: "Meetings", status: "completed", time: "4h ago" },
  { id: 4, title: "Update API documentation", category: "Documentation", status: "pending", time: "5h ago" },
  { id: 5, title: "Fix responsive issues", category: "Development", status: "completed", time: "6h ago" },
  { id: 6, title: "Create user flow diagram", category: "Design", status: "completed", time: "7h ago" }
];

const categoryColors: Record<string, string> = {
  "Development": "bg-blue-100 text-blue-700 hover:bg-blue-100",
  "Design": "bg-purple-100 text-purple-700 hover:bg-purple-100",
  "Meetings": "bg-green-100 text-green-700 hover:bg-green-100",
  "Documentation": "bg-orange-100 text-orange-700 hover:bg-orange-100"
};

export function RecentTasks() {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle>Recent Tasks</CardTitle>
        <CardDescription>Your most recent task activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3 flex-1">
                {task.status === "completed" ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${task.status === "completed" ? "text-slate-700" : "text-slate-900"}`}>
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{task.time}</p>
                </div>
              </div>
              <Badge className={categoryColors[task.category]}>
                {task.category}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
