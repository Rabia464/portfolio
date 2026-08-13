"use client";

import { Download, Eye, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { Button } from "@/components/ui/button";

export function ResumeDownload() {
  return (
    <section id="resume" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-background to-background p-12 text-center md:p-16">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary/5 blur-3xl" />

            <div className="relative">
              <FileText className="mx-auto mb-6 h-12 w-12 text-primary" />
              <SectionHeader
                label="Resume"
                title="Download my CV"
                description="Get a detailed overview of my experience, skills, and achievements."
                align="center"
                className="mx-auto"
              />

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton variant="gradient" size="lg" href={profile.resumeUrl}>
                  <Download className="h-4 w-4" />
                  Download PDF
                </MagneticButton>
                <Button variant="outline" size="lg" asChild>
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Eye className="h-4 w-4" />
                    View Online
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
