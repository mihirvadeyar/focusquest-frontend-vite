import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, Circle } from "lucide-react";
import type { Task } from "../types/task";
import { useState } from "react";
import type { TaskData } from "../types/task";
import CompleteTaskModal from "./CompleteTaskModal";
import { categoryColors } from "../types/task";
interface TasksListProps {
  title: string;
  description: string;
  tasks: Task[];
  onTaskToggle?: () => void;
}

const TasksList: React.FC<TasksListProps> = ({ title, description, tasks, onTaskToggle }) => {
 
    const [showModal, setShowModal] = useState<boolean>(false);
    const [toggledTask, setToggledTask] = useState<TaskData | null>(null);

    // After completing a task → refresh from backend
    const handleTaskCompleted = (): void => {
        setShowModal(false);
        if(onTaskToggle) onTaskToggle();
    };

    const handleTaskToggle = (task: Task): void => {
        setToggledTask(task);
        setShowModal(true);
    }

    return (
        <>
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3 flex-1">
                {task.status === "COMPLETED" ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300 flex-shrink-0" 
                  onClick={() => handleTaskToggle(task)}/>
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${task.status === "COMPLETED" ? "text-slate-700" : "text-slate-900"}`}>
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{task.updatedAt}</p>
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
    <CompleteTaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onTaskCompleted={handleTaskCompleted}
        taskData={toggledTask}
      />
      </>
  );
}

export default TasksList;