import type { ProjectItem } from '../data/portfolioData';
import { RadialProjectWheel } from './RadialProjectWheel';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedProjectId?: string | null;
}

export function ProjectsSection({
  onSelectProject,
  selectedProjectId = null,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="pt-8 md:pt-12 pb-6 md:pb-10">
      <RadialProjectWheel
        onSelectProject={onSelectProject}
        selectedProjectId={selectedProjectId}
      />
    </section>
  );
}
