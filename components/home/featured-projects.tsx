import { ProjectCard } from "@/components/projects/project-cards";
import { homeSections, projects } from "@/lib/constants";
import Section from "./section";

const FeaturedProjects = () => {
  const { title, link } = homeSections.projects;

  return (
    <Section id="projects" title={title} link={{ href: "/projects", label: link }}>
      <div className="grid grid-cols-3 gap-[2.6%] max-[801px]:grid-cols-1 max-[801px]:gap-8">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default FeaturedProjects;
