import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/social-icons";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} | ${profile.name}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | ${profile.name}`,
      description: project.shortDescription,
      type: "article",
      images: [{ url: project.image, alt: `${project.name} preview screenshot` }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <p className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
          Case Study
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="font-mono text-[11px] font-normal"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="relative mt-10 aspect-video overflow-hidden rounded-3xl border border-border bg-muted">
          <ImageWithFallback
            src={project.image}
            alt={`${project.name} preview screenshot`}
            fill
            className="object-cover"
            priority
            fallbackText={project.name.charAt(0)}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button
              size="lg"
              render={
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />
              }
            >
              <ExternalLink className="h-4 w-4" />
              Visit Live Site
            </Button>
          )}
          {project.githubUrl && (
            <Button
              size="lg"
              variant="outline"
              render={
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubIcon className="h-4 w-4" />
              View Source
            </Button>
          )}
        </div>

        <div className="mt-14 space-y-12">
          <section>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              About the project
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/90">
              {project.description}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Challenges
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {project.challenges}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Future improvements
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {project.improvements}
            </p>
          </section>
        </div>

        {/* Next project */}
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group mt-16 flex items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 transition-all hover:border-primary/35 sm:p-7"
        >
          <div>
            <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              Next project
            </p>
            <p className="mt-1.5 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {nextProject.name}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
        </Link>
      </div>
    </article>
  );
}
