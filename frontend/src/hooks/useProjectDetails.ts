import { useCallback, useEffect, useState } from "react";
import type { Project } from "../types";
import { projectService } from "../services/projectService";

export const useProjectDetails = (projectId: number) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProject = useCallback(async () => {
    if (!Number.isInteger(projectId) || projectId <= 0) {
      setLoading(false);
      setError("Invalid project id.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.getProject(projectId);
      setProject(data);
    } catch {
      setError("Unable to load this project.");
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    void fetchProject();
  }, [fetchProject]);

  return { project, setProject, loading, error, refetch: fetchProject };
};
