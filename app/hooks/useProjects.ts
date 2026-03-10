"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProject, listProjects, type Project } from "../lib/api/endpoints/projects";
import { queryKeys } from "../lib/queryKeys";

export function useProjects() {
  const queryClient = useQueryClient();
  const projectsQuery = useQuery<Project[]>({
    queryKey: queryKeys.projects,
    queryFn: listProjects,
  });

  const createMutation = useMutation({
    mutationFn: (name: string) => createProject({ name }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.projects });
    },
  });

  return {
    projects: projectsQuery.data ?? [],
    loading: projectsQuery.isLoading,
    addProject: (name: string) => createMutation.mutateAsync(name),
    refresh: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects }),
  };
}
