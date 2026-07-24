"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectModal from "@/components/project-modal";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) {
      const html = document.documentElement;
      const body = document.body;
      const originalOverflowHtml = html.style.overflow;
      const originalOverflowBody = body.style.overflow;
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      return () => {
        html.style.overflow = originalOverflowHtml;
        body.style.overflow = originalOverflowBody;
      };
    }
  }, [open]);

  return (
    <Card className="group overflow-hidden transition-all hover:border-primary/30 hover:shadow-sm">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <ImageWithFallback
          src={project.image}
          alt={`${project.name} preview screenshot`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fallbackText={project.name.charAt(0)}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <h3 className="font-semibold">{project.name}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Stack */}
        <div className="mt-4 flex flex-1 flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {project.stack.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{project.stack.length - 4}
            </Badge>
          )}
        </div>

        {/* CTA */}
        <div className="mt-5 flex flex-1 items-center gap-3">
          <Button variant="default" size="sm" onClick={() => setOpen(true)}>
            View More
          </Button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
            >
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="mr-1.5 h-3.5 w-3.5">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>

      <ProjectModal project={project} open={open} onOpenChange={setOpen} />
    </Card>
  );
}
