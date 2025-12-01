import React from "react";
import { createXpApiClient } from "../lib/axios";
import { ENDPOINTS } from "../config/api";
import type { DailyTaskTotal, WeeklyTaskTotal } from "../types/task";

interface TaskSummaryOverview {
    weeklyTaskTotals: WeeklyTaskTotal[];
}

interface UseDailyTaskOverviewReturn {
    overview: TaskSummaryOverview | null;
    thisWeek: WeeklyTaskTotal | null;
    lastWeek: WeeklyTaskTotal | null;
    todayTaskTotal: DailyTaskTotal | null;
    loading: boolean;
    error: Error | null;
}

export function useDailyTaskOverview(api: ReturnType<typeof createXpApiClient>): UseDailyTaskOverviewReturn {
    const [overview, setOverview] = React.useState<TaskSummaryOverview | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<Error | null>(null);

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await api.get(ENDPOINTS.xp.overview);
                setOverview(response.data);
                setError(null);
            } catch (err) {
                console.error("Error fetching tasks:", err);
                setError(err instanceof Error ? err : new Error("Unknown error"));
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [api]);

    const thisWeek = overview?.weeklyTaskTotals?.[1] || null;
    const lastWeek = overview?.weeklyTaskTotals?.[0] || null;
    const todayTaskTotal = thisWeek?.dailyTaskTotals?.at(-1) || null;

    return {
        overview,
        thisWeek,
        lastWeek,
        todayTaskTotal,
        loading,
        error
    };
}
