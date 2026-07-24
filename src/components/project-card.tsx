"use client";

import { useState } from "react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectModal from "@/components/project-modal";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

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
      <div className="p-5">
        <h3 className="font-semibold">{project.name}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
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
        <div className="mt-5 flex items-center gap-3">
          <Button variant="default" size="sm" onClick={() => setOpen(true)}>
            View More
          </Button>
        </div>
      </div>

      <ProjectModal project={project} open={open} onOpenChange={setOpen} />
    </Card>
  );
}
