import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { projects } from "@/data/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} | Md Siam Kazi`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Md Siam Kazi`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-24">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Back link */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-8"
          render={<Link href="/#projects" />}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>

        {/* Hero image */}
        <div className="relative mb-8 aspect-video overflow-hidden rounded-2xl border border-border bg-muted">
          <ImageWithFallback
            src={project.image}
            alt={`${project.name} preview screenshot`}
            fill
            className="object-cover"
            priority
            fallbackText={project.name.charAt(0)}
          />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {project.shortDescription}
          </p>

          {/* Links */}
          <div className="mt-4 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button size="sm" render={<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />}>
                <ExternalLink className="mr-1.5 h-4 w-4" />
                Live Demo
              </Button>
            )}
            {project.githubUrl && (
              <Button
                variant="outline"
                size="sm"
                render={<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" />}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="mr-1.5 h-4 w-4">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Source Code
              </Button>
            )}
          </div>
        </div>

        {/* Stack */}
        <div className="mb-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Description */}
        <Card className="mb-8 p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            About
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </Card>

        {/* Challenges */}
        <Card className="mb-8 p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Challenges
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {project.challenges}
          </p>
        </Card>

        {/* Improvements */}
        <Card className="mb-8 p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Future Improvements
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {project.improvements}
          </p>
        </Card>
      </article>
    </div>
  );
}