import { Container } from "@/components/container";
import { ProjectList } from "@/components/content-lists";
import { PageHeader } from "@/components/page-header";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Selected projects by Sonu: things I've designed, built and shipped.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects().map((p) => p.meta);
  return (
    <>
      <PageHeader eyebrow="Projects" title="Things I've built.">
        <p>A selection of products, experiments and side projects, with notes on how they came together.</p>
      </PageHeader>
      <Container>
        {projects.length > 0 ? (
          <ProjectList projects={projects} />
        ) : (
          <p className="text-stone">No projects yet. Check back soon.</p>
        )}
      </Container>
    </>
  );
}
