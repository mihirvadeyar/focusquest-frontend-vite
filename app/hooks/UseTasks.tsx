import React from "react";
import { useAuth } from "../context/AuthContext";
import { createTaskApiClient } from "../lib/axios";
import { ENDPOINTS } from "../config/api";
import type { Task } from "../types/task";

export const useTasks = () => {
    const { token } = useAuth();
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<Error | null>(null);
    const api = React.useMemo(() => createTaskApiClient(token), [token]);

    // Reusable fetch
    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get(ENDPOINTS.tasks.getAll);
            return response.data;
        } catch (err) {
            const error = err instanceof Error ? err : new Error("Unknown error");
            setError(error);
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    return { fetchTasks, loading, error };
}