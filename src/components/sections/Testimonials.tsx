"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Testimonials"
            title="What people say"
            align="center"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <div className="glass-card relative flex h-full flex-col p-8">
                <Quote className="mb-4 h-8 w-8 text-primary/30" />
                <p className="flex-1 text-muted-foreground leading-relaxed">
                  &ldquo;{item.content}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                  {item.avatar && (
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
