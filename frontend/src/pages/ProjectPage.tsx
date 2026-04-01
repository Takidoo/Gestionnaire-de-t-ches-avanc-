import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TaskForm } from "../components/forms/TaskForm";
import { TaskItem } from "../components/TaskItem";
import { Card } from "../components/ui/Card";
import { useProjectDetails } from "../hooks/useProjectDetails";
import { projectService } from "../services/projectService";
import type { TaskStatus } from "../types";
import { ArrowLeft, CheckCircle2, CircleDashed, Inbox, Loader, ListChecks } from "lucide-react";
import { Badge } from "../components/ui/Badge";

export const ProjectPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const parsedProjectId = useMemo(() => Number(projectId), [projectId]);

  const { project, setProject, loading, error } = useProjectDetails(parsedProjectId);

  const handleCreateTask = async (values: {
    title: string;
    description?: string;
    status: TaskStatus;
    priority: "low" | "medium" | "high";
  }) => {
    if (!project) return;
    const created = await projectService.createTask(project.id, values);
    setProject({ ...project, tasks: [...(project.tasks ?? []), created] });
  };

  const handleTaskStatusUpdate = async (taskId: number, status: TaskStatus) => {
    if (!project) return;
    const updated = await projectService.updateTask(taskId, { status });
    setProject({
      ...project,
      tasks: (project.tasks ?? []).map((task) => (task.id === taskId ? updated : task)),
    });
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!project) return;
    await projectService.deleteTask(taskId);
    setProject({
      ...project,
      tasks: (project.tasks ?? []).filter((task) => task.id !== taskId),
    });
  };

  if (!Number.isInteger(parsedProjectId) || parsedProjectId <= 0) {
    return <p className="alert-error">Invalid project id.</p>;
  }

  const tasks = project?.tasks ?? [];
  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = tasks.filter((t) => t.status === "in_progress").length;
  const doneCount = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="page-stack">
      <button
        onClick={() => navigate("/dashboard")}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-white"
      >
        <ArrowLeft size={14} />
        Back
      </button>

      {loading && (
        <div className="flex items-center gap-3 py-8">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <span className="text-sm text-slate-500">Loading project...</span>
        </div>
      )}

      {error && <p className="alert-error">{error}</p>}

      {project && (
        <>
          {/* Project header */}
          <Card variant="elevated" className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="heading-page">{project.name}</h1>
                <p className="text-secondary mt-1">{project.description || "No description"}</p>
              </div>
              <div className="stat-chip shrink-0">
                <ListChecks size={14} className="text-cyan-400" />
                {tasks.length} task{tasks.length !== 1 ? "s" : ""}
              </div>
            </div>

            {tasks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                <Badge variant="warning" dot>
                  <CircleDashed size={11} className="mr-0.5" />
                  {todoCount} todo
                </Badge>
                <Badge variant="info" dot>
                  <Loader size={11} className="mr-0.5" />
                  {inProgressCount} in progress
                </Badge>
                <Badge variant="success" dot>
                  <CheckCircle2 size={11} className="mr-0.5" />
                  {doneCount} done
                </Badge>
              </div>
            )}
          </Card>

          {/* Create task */}
          <TaskForm onSubmit={handleCreateTask} />

          {/* Task list */}
          {tasks.length === 0 ? (
            <div className="empty-state">
              <Inbox size={40} className="mb-4 text-slate-600" />
              <p className="text-sm font-medium text-slate-400">No tasks yet</p>
              <p className="text-tertiary mt-1">Add a task to start tracking progress.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onStatusChange={handleTaskStatusUpdate}
                  onDelete={handleDeleteTask}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
};
