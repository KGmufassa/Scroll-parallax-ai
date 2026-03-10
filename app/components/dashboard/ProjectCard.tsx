import type { Project } from "../../lib/api/endpoints/projects";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <h3 className="text-base font-semibold text-slate-900">{project.name}</h3>
      <p className="mt-1 text-sm text-slate-600">Status</p>
      <div className="mt-2">
        <Badge label={project.status} />
      </div>
    </Card>
  );
}
