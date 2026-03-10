"use client";

import { useProjects } from "../../hooks/useProjects";
import { ProjectCard } from "./ProjectCard";
import { Button } from "../ui/Button";

export function ProjectGrid() {
  const { projects, addProject, loading } = useProjects();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Projects</h2>
        <Button variant="secondary" onClick={() => void addProject(`Project ${projects.length + 1}`)}>
          New project
        </Button>
      </div>
      {loading ? <p className="text-sm text-slate-500">Loading projects...</p> : null}

      <div className="grid gap-3 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
      </div>
    </section>
  );
}
