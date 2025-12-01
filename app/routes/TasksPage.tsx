import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

import TasksList from "../components/TasksList";
import { useTasks } from "../hooks/UseTasks";
import type { Task } from "../types/task";
import TaskAddModal from "~/components/TaskAddModal";
import { cn } from "../components/ui/utils";

const TasksPage = () => {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);

  const { fetchTasks, loading } = useTasks();
  const loadTasks = async () => {
    const data = await fetchTasks();
    setTasks(data || []);
  };
  // Fetch tasks on page load
  useEffect(() => {
    loadTasks();
  }, []);

  // After adding a task → refresh from backend
  const handleTaskAdded = () => {
    setShowModal(false);
    loadTasks();
  };

  const handleTaskCompletionToggle = async () => {
    loadTasks();
  }

  const pendingTasks = tasks.filter(t => t.status === "PENDING");
  const completedTasks = tasks.filter(t => t.status === "COMPLETED");
  return (
    <Container className="py-5">
      <Row>
        <Col><h2 className="fw-bold mb-4 text-dark">Your Tasks</h2></Col>
      </Row>

      <Row>
        <Col md={6}><TasksList title="Pending Tasks" description="Tasks yet to be completed" tasks={pendingTasks} onTaskToggle={handleTaskCompletionToggle} /></Col>
        <Col md={6}><TasksList title="Completed Tasks" description="Your completed tasks" tasks={completedTasks} onTaskToggle={handleTaskCompletionToggle} /></Col>
      </Row>

      <button

        className={cn(
          "position-fixed items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 mx-2",
          "bg-gradient-to-br from-blue-700 to-purple-800 text-white shadow-lg shadow-blue-600/50 rounded-xl ring-1 ring-blue-400/25"
        )}
        onClick={() => setShowModal(true)}
        style={{
          bottom: "40px",
          right: "40px",
          border: "none",
          borderRadius: "12px",
          padding: "10px 18px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
        }}
      >
        + Add Task
      </button>


      <TaskAddModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onTaskAdded={handleTaskAdded}
      />
    </Container>
  );
};

export default TasksPage;