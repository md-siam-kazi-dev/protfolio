"use client";

import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/data/profile";
import FadeInWrapper from "@/components/fade-in-wrapper";

export default function ResumeSection() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section
        id="resume"
        className="border-t border-border py-24 sm:py-32"
      >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Resume"
          title="Download My Resume"
          description="Get a comprehensive overview of my skills, experience, and education."
        />

        <Card className="mx-auto max-w-xl p-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </div>

          <h3 className="text-xl font-semibold">{profile.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>

          <div className="mt-4 flex justify-center gap-2">
            <Badge variant="secondary">PDF</Badge>
            <Badge variant="secondary">Updated Recently</Badge>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {/* TODO: Replace /resume.pdf with the actual resume file in the public/ directory */}
            My resume includes details about my work experience, education,
            technical skills, and projects.
          </p>

          <Button
            size="lg"
            className="mt-6 w-full sm:w-auto"
            render={
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
              />
            }
          >
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </Button>

          
        </Card>
      </div>
      </section>
    </FadeInWrapper>
  );
}