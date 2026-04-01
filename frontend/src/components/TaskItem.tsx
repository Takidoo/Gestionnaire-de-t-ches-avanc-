import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import type { Task, TaskStatus } from "../types";
import { Badge } from "./ui/Badge";
import { CheckCircle2, CircleDashed, Loader, Trash2 } from "lucide-react";
import { useState } from "react";
import { Modal } from "./ui/Modal";

interface Props {
  task: Task;
  onStatusChange: (taskId: number, status: TaskStatus) => Promise<void>;
  onDelete: (taskId: number) => Promise<void>;
}

const statusConfig: Record<TaskStatus, { icon: typeof CheckCircle2; color: string; badge: "warning" | "info" | "success"; label: string }> = {
  todo: { icon: CircleDashed, color: "text-amber-400", badge: "warning", label: "Todo" },
  in_progress: { icon: Loader, color: "text-cyan-400", badge: "info", label: "In progress" },
  done: { icon: CheckCircle2, color: "text-emerald-400", badge: "success", label: "Done" },
};

const priorityConfig: Record<string, { variant: "danger" | "warning" | "neutral"; label: string }> = {
  high: { variant: "danger", label: "High" },
  medium: { variant: "warning", label: "Medium" },
  low: { variant: "neutral", label: "Low" },
};

export const TaskItem = ({ task, onStatusChange, onDelete }: Props) => {
  const [openConfirm, setOpenConfirm] = useState(false);

  const handleDelete = async () => {
    await onDelete(task.id);
    setOpenConfirm(false);
  };

  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority ?? "medium"] ?? priorityConfig.medium;
  const StatusIcon = status.icon;

  const accentColor =
    task.status === "done"
      ? "rgb(52, 211, 153)"
      : task.status === "in_progress"
        ? "rgb(34, 211, 238)"
        : "rgb(251, 191, 36)";

  return (
    <>
      <Card as="li" className="group relative flex flex-col gap-4 overflow-hidden p-4 transition-all duration-200 hover:border-[var(--border-strong)] sm:flex-row sm:items-center sm:justify-between">
        <span
          className="absolute inset-y-0 left-0 w-[3px] rounded-r-full"
          style={{ backgroundColor: accentColor }}
        />

        <div className="min-w-0 pl-3">
          <div className="mb-1.5 flex items-center gap-2">
            <StatusIcon size={15} className={status.color} />
            <h4 className="truncate text-sm font-medium text-white">{task.title}</h4>
          </div>
          <p className="mb-2.5 truncate text-xs text-slate-500">
            {task.description || "No description"}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant={status.badge} dot>{status.label}</Badge>
            <Badge variant={priority.variant} dot>{priority.label}</Badge>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 pl-3">
          <select
            value={task.status}
            onChange={(event) => void onStatusChange(task.id, event.target.value as TaskStatus)}
            className="select-dark max-w-[140px]"
          >
            <option value="todo">To do</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpenConfirm(true)}
            className="text-slate-500 hover:text-rose-400"
          >
            <Trash2 size={14} />
          </Button>
        </div>
      </Card>

      <Modal
        open={openConfirm}
        onClose={() => setOpenConfirm(false)}
        title="Delete task"
        description="This action cannot be undone."
      >
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => setOpenConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={() => void handleDelete()}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};
