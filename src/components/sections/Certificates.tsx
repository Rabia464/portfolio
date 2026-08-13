"use client";

import { ExternalLink, ShieldCheck } from "lucide-react";
import { certificates } from "@/data/certificates";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Certificates() {
  return (
    <section id="certificates" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Certificates"
            title="Professional credentials"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.08}>
              <div className="glass-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <ShieldCheck className="mb-4 h-8 w-8 text-primary" />
                <h3 className="font-semibold">{cert.name}</h3>
                <p className="mt-1 text-sm text-primary">{cert.issuer}</p>
                <p className="mt-1 text-xs text-muted-foreground">{cert.date}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center gap-1 pt-4 text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
