import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import ImageWithFallback from "@/components/image-with-fallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/social-icons";
import { projects } from "@/data/projects";
import FadeInWrapper from "@/components/fade-in-wrapper";

export default function ProjectsSection() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.slug !== featured.slug);

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="projects" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Projects"
            title="Things I've Built"
            description="Real products, shipped and live — each one taught me something new about building for the web."
          />

          {/* Featured project */}
          <article className="group mb-6 grid overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:border-primary/35 lg:grid-cols-2">
            <Link
              href={`/projects/${featured.slug}`}
              className="relative block min-h-64 overflow-hidden bg-muted lg:min-h-full"
              aria-label={`${featured.name} — project details`}
            >
              <ImageWithFallback
                src={featured.image}
                alt={`${featured.name} preview screenshot`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                fallbackText={featured.name.charAt(0)}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-card/10"
                aria-hidden="true"
              />
            </Link>

            <div className="flex flex-col p-7 sm:p-10">
              <Badge className="w-fit gap-1.5 border-primary/30 bg-primary/10 font-medium text-primary hover:bg-primary/10">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Project
              </Badge>
              <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                <Link
                  href={`/projects/${featured.slug}`}
                  className="transition-colors hover:text-primary"
                >
                  {featured.name}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {featured.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {featured.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="font-mono text-[11px] font-normal"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                {featured.liveUrl && (
                  <Button
                    render={
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Site
                  </Button>
                )}
                {featured.githubUrl && (
                  <Button
                    variant="outline"
                    render={
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </Button>
                )}
                <Link
                  href={`/projects/${featured.slug}`}
                  className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Remaining projects */}
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
