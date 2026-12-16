"use client";

import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Twitter,
  Circle,
} from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const availabilityColors = {
  available: "bg-emerald-500",
  open: "bg-amber-500",
  unavailable: "bg-red-500",
};

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="container-narrow">
        <Reveal>
          <SectionHeader
            label="Contact"
            title="Let's connect"
            description="Have a project in mind or want to collaborate? I'd love to hear from you."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="space-y-8">
              <div className="glass-card p-6">
                <div className="flex items-center gap-3">
                  <Circle
                    className={cn(
                      "h-3 w-3 fill-current",
                      availabilityColors[profile.availability]
                    )}
                  />
                  <span className="font-medium">{profile.availabilityMessage}</span>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-5 w-5" />
                  {profile.email}
                </a>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  {profile.location}
                </div>
              </div>

              <div className="flex gap-3">
                {socials.slice(0, 4).map((social) => {
                  const icons = { github: Github, linkedin: Linkedin, twitter: Twitter, email: Mail };
                  const Icon = icons[social.icon as keyof typeof icons] ?? Mail;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card space-y-6 p-8">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <Button type="submit" variant="gradient" className="w-full" disabled={submitted}>
                {submitted ? (
                  "Opening email client..."
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
