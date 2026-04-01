import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import type { TaskStatus } from "../../types";
import { Plus } from "lucide-react";

interface Props {
  onSubmit: (values: {
    title: string;
    description?: string;
    status: TaskStatus;
    priority: "low" | "medium" | "high";
  }) => Promise<void>;
}

export const TaskForm = ({ onSubmit }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ title, description, status, priority });
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card as="form" className="space-y-4 p-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="sm:max-w-[260px]"
        />
        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1"
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          className="select-dark sm:max-w-[160px]"
        >
          <option value="todo">To do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
          className="select-dark sm:max-w-[160px]"
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <Button type="submit" disabled={loading} className="sm:ml-auto">
          <Plus size={15} />
          {loading ? "Adding..." : "Add task"}
        </Button>
      </div>
    </Card>
  );
};
