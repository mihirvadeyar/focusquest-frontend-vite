export interface Task {
  id: string;
  userEmail: string;
  title: string;
  description: string;
  category: string;
  status: 'PENDING' | 'COMPLETED';
  frequency: string;
  streak: number;
  createdAt: string;
  updatedAt: string;
  lastCompletedDate: string;
}

export interface TaskData {
    id: string;
    title: string;
    description: string;
    category: string;
    status: string;
}

export interface TaskLog{
    id: string;
    taskId: string;
    userEmail: string;
    category: string;
    timeSpent: string;
    notes: string;
    dateCompleted: string;
    xp: number;
    streak: number;
}

export type TaskStatus = 'PENDING' | 'COMPLETED';
export type TaskCategory = 'CHORES' | 'HEALTH' | 'HOBBY' | 'LEARNING' | 'WORK' | 'MUSTDO' | 'OTHER';
export type TaskFrequency = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ONCE';

export const categoryColors: Record<string, string> = {
  "HEALTH": "bg-green-100 text-blue-700 hover:bg-blue-100",
  "RECREATION": "bg-green-100 text-blue-700 hover:bg-blue-100",
  "PERSONAL": "bg-blue-100 text-blue-700 hover:bg-blue-100",
  "CHORES": "bg-purple-100 text-purple-700 hover:bg-purple-100",
  "WORK": "bg-bue-100 text-green-700 hover:bg-green-100",
  "MUSTDO": "bg-red-100 text-red-700 hover:bg-red-100",
  "OTHER": "bg-orange-100 text-orange-700 hover:bg-orange-100"
};

export interface DailyTaskSummary {
  id: number;
  userEmail: string;
  date: string;
  totalTasks: number;
  totalXp: number;
  category: TaskCategory
};

export interface DailyTaskTotal {
  date: string;
  totalTasks: number;
  totalXp: number;
  dailyTaskSummaries: DailyTaskSummary[];
}

export interface WeeklyTaskTotal {
  weekStartDate: string;
  weekEndDate: string;
  totalTasks: number;
  totalXp: number;
  dailyTaskTotals: DailyTaskTotal[];
}

