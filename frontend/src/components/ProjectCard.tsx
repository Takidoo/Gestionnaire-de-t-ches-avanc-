import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import type { Project } from "../types";
import { ArrowUpRight, FolderKanban, ListChecks, Trash2 } from "lucide-react";
import { useState } from "react";
import { Modal } from "./ui/Modal";

interface Props {
  project: Project;
  onDelete: (projectId: number) => Promise<void>;
}

export const ProjectCard = ({ project, onDelete }: Props) => {
  const [openConfirm, setOpenConfirm] = useState(false);

  const handleDelete = async () => {
    await onDelete(project.id);
    setOpenConfirm(false);
  };

  const taskCount = project._count?.tasks ?? 0;

  return (
    <>
      <Card variant="glow" as="article" className="group flex flex-col p-5 transition-all duration-300 hover:-translate-y-0.5">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-cyan-500/20 to-cyan-500/5 text-cyan-400">
            <FolderKanban size={18} />
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ListChecks size={12} />
            {taskCount} task{taskCount > 1 ? "s" : ""}
          </div>
        </div>

        <h3 className="heading-section mb-1">{project.name}</h3>
        <p className="text-secondary mb-5 line-clamp-2 flex-1">
          {project.description || "No description"}
        </p>

        <div className="flex items-center gap-2 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
          >
            Open
            <ArrowUpRight size={12} />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpenConfirm(true)}
            className="ml-auto text-slate-500 hover:text-rose-400"
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </Card>

      <Modal
        open={openConfirm}
        onClose={() => setOpenConfirm(false)}
        title="Delete project"
        description="This action is permanent and will remove all project tasks."
      >
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => setOpenConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={() => void handleDelete()}>
            Delete project
          </Button>
        </div>
      </Modal>
    </>
  );
};
