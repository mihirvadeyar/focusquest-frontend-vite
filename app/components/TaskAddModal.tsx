import React, { useState, useEffect } from "react";
import { Modal, Form, Row, Col, Button } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { createTaskApiClient } from "../lib/axios";
import { ENDPOINTS } from "../config/api";
import { cn } from "./ui/utils";
interface NewTask {
  title: string;
  description: string;
  category: string;
  frequency: string;
}

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTaskAdded: (task: NewTask) => void;
}

interface EnumsResponse {
  taskCategoryList: string[];
  taskFrequencyList: string[];
}

const TaskAddModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onTaskAdded }) => {
  const [newTask, setNewTask] = useState<NewTask>({
    title: "",
    description: "",
    category: "",
    frequency: "",
  });

  const [categories, setCategories] = useState<string[]>([]);
  const [frequencies, setFrequencies] = useState<string[]>([]);
  const { token } = useAuth();
  const api = createTaskApiClient(token);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const enums = await api.get<EnumsResponse>(ENDPOINTS.tasks.enums);
        setCategories(enums.data.taskCategoryList || []);
        setFrequencies(enums.data.taskFrequencyList || []);
      } catch (error) {
        console.error("Failed to fetch dropdown data:", error);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      await api.post(ENDPOINTS.tasks.create, newTask);
      onTaskAdded(newTask);
      setNewTask({ title: "", category: "", frequency: "", description: "" });
      onClose();
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal show={isOpen} onHide={onClose} centered dialogClassName="modal-dialog-centered">
      <Modal.Header closeButton className="border-0 bg-light">
        <Modal.Title>Add Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="taskTitle">
            <Form.Label className="fw-semibold">Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={newTask.title}
              onChange={handleChange}
              placeholder="e.g. Read 20 pages"
              required
            />
          </Form.Group>

          <Form.Group controlId="taskDescription" className="mt-3">
            <Form.Label className="fw-semibold">Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={newTask.description}
              onChange={handleChange}
              placeholder="Optional details"
            />
          </Form.Group>

          <Row className="mt-3">
            <Col>
              <Form.Group controlId="taskCategory">
                <Form.Label className="fw-semibold">Category</Form.Label>
                <Form.Select name="category" value={newTask.category} onChange={handleChange}>
                  <option value="">Choose category...</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col>
              <Form.Group controlId="taskFrequency">
                <Form.Label className="fw-semibold">Frequency</Form.Label>
                <Form.Select name="frequency" value={newTask.frequency} onChange={handleChange}>
                  <option value="">Choose frequency...</option>
                  {frequencies.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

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
              Add Task
            </button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default TaskAddModal;
