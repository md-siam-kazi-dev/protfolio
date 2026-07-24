"use client";

import { ExternalLink } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProjectModal({
  project,
  open,
  onOpenChange,
}: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto scrollbar-hide sm:max-w-2xl">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-xl">{project.name}</DialogTitle>
          <DialogDescription>{project.shortDescription}</DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6">
          {/* Image */}
          <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
            <ImageWithFallback
              src={project.image}
              alt={`${project.name} preview screenshot`}
              fill
              className="object-cover"
              fallbackText={project.name.charAt(0)}
            />
          </div>

          {/* Description */}
          <div className="mt-6">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              About
            </h4>
            <p className="text-sm leading-relaxed">{project.description}</p>
          </div>

          <Separator className="my-6" />

          {/* Tech Stack */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-6" />

          {/* Challenges */}
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Challenges
            </h4>
            <p className="text-sm leading-relaxed">{project.challenges}</p>
          </div>

          <Separator className="my-6" />

          {/* Improvements */}
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Future Improvements
            </h4>
            <p className="text-sm leading-relaxed">{project.improvements}</p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button render={<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />}>
                <ExternalLink className="mr-2 h-4 w-4" /> Live Site
              </Button>
            )}
            {project.githubUrl && (
              <Button variant="outline" render={<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" />}>
                <GithubIcon className="mr-2 h-4 w-4" /> GitHub
              </Button>
            )}
            <Button
              variant="ghost"
              className="ml-auto"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}