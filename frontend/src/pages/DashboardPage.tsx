import { ProjectCard } from "../components/ProjectCard";
import { ProjectForm } from "../components/forms/ProjectForm";
import { useProjects } from "../hooks/useProjects";
import { projectService } from "../services/projectService";
import { Boxes, CheckCircle2, FolderKanban, Inbox } from "lucide-react";

export const DashboardPage = () => {
  const { projects, setProjects, loading, error } = useProjects();

  const handleCreateProject = async (values: { name: string; description?: string }) => {
    const created = await projectService.createProject(values);
    setProjects((previous) => [created, ...previous]);
  };

  const handleDeleteProject = async (projectId: number) => {
    await projectService.deleteProject(projectId);
    setProjects((previous) => previous.filter((project) => project.id !== projectId));
  };

  const totalTasks = projects.reduce((acc, p) => acc + (p.tasks?.length ?? 0), 0);

  return (
    <div className="page-stack">
      {/* Hero */}
      <div>
        <h1 className="heading-page">Projects</h1>
        <p className="text-secondary mt-1">Manage your workspaces and keep tasks organized.</p>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-3">
        <div className="stat-chip">
          <FolderKanban size={14} className="text-cyan-400" />
          {projects.length} project{projects.length !== 1 ? "s" : ""}
        </div>
        <div className="stat-chip">
          <Boxes size={14} className="text-indigo-400" />
          {totalTasks} task{totalTasks > 1 ? "s" : ""}
        </div>
        <div className="stat-chip">
          <CheckCircle2 size={14} className="text-emerald-400" />
          Active workspace
        </div>
      </div>

      {/* Create */}
      <ProjectForm onSubmit={handleCreateProject} />

      {/* List */}
      {loading && (
        <div className="flex items-center gap-3 py-8">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <span className="text-sm text-slate-500">Loading projects...</span>
        </div>
      )}

      {error && <p className="alert-error">{error}</p>}

      {!loading && projects.length === 0 ? (
        <div className="empty-state">
          <Inbox size={40} className="mb-4 text-slate-600" />
          <p className="text-sm font-medium text-slate-400">No projects yet</p>
          <p className="text-tertiary mt-1">Create your first project to get started.</p>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onDelete={handleDeleteProject} />
          ))}
        </section>
      )}
    </div>
  );
};
