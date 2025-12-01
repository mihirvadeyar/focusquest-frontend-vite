import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import type { TaskData } from "../types/task";
import { categoryColors } from "../types/task";
import { Badge } from "./ui/badge";
import { createTaskApiClient } from "../lib/axios";
import { ENDPOINTS } from "../config/api";
import { cn } from "./ui/utils";
interface TaskCompletionData {
    taskId: string;
    taskStatus: string;
    timeSpent: string;
    notes: string;
}

interface CompleteTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onTaskCompleted: (task: TaskData) => void;
    taskData: TaskData | null;
}

const CompleteTaskModal: React.FC<CompleteTaskModalProps> = ({ isOpen, onClose, onTaskCompleted, taskData }) => {
    const [taskCompletionData, setTaskCompletionData] = useState<TaskCompletionData>({
        taskId: "",
        taskStatus: "",
        timeSpent: "",
        notes: "",
    });
    if (!isOpen || !taskData) return null;
    const { token } = useAuth();
    const api = createTaskApiClient(token);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTaskCompletionData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        try {
            taskCompletionData.taskId = taskData.id;
            taskCompletionData.taskStatus = "COMPLETED";
            axios.defaults.headers.common['Auth-Token'] = token
            await api.post(ENDPOINTS.tasks.complete, taskCompletionData);
            onTaskCompleted(taskData); // Refresh parent task list
            setTaskCompletionData({
                taskId: "",
                taskStatus: "",
                timeSpent: "",
                notes: "",
            }); // Reset form
            onClose(); // Close modal
        } catch (error) {
            console.error("Error creating task:", error);
        }
    };

    return (
        <Modal show={isOpen} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{taskData.title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Badge className={categoryColors[taskData.category]}>
                    {taskData.category}
                </Badge>
                <p>{taskData.description}</p>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="formTaskTimeSpent">
                        <Form.Label className="fw-semibold">Time Spent</Form.Label>
                        <Form.Control
                            type="text"
                            name="timeSpent"
                            placeholder="Time Spent (in minutes)"
                            value={taskCompletionData.timeSpent}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formTaskNotes">
                        <Form.Label className="fw-semibold">Notes</Form.Label>
                        <Form.Control
                            as="textarea" rows={3}
                            name="notes"
                            placeholder="Enter any notes about the task"
                            value={taskCompletionData.notes}
                            onChange={handleChange}
                        />
                    </Form.Group>
                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Button variant="outline-secondary" onClick={onClose}>
                            Cancel
                        </Button>
                        <button

                            className={cn(
                                " items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 mx-2",
                                "bg-gradient-to-br from-blue-700 to-purple-800 text-white shadow-lg shadow-blue-600/50 rounded-xl ring-1 ring-blue-400/25"
                            )}
                            type="submit"
                        >
                            Complete
                        </button>
                    </div>
                </Form>
            </Modal.Body>

        </Modal>
    );
};

export default CompleteTaskModal;