"use client";

import { Github, Linkedin, Mail, Twitter, Globe, GraduationCap } from "lucide-react";
import type { SocialLink } from "@/types";
import { cn } from "@/lib/utils";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
  website: Globe,
  scholar: GraduationCap,
  medium: Globe,
};

interface SocialIconsProps {
  links: SocialLink[];
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function SocialIcons({ links, className, size = "md" }: SocialIconsProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const iconSizes = {
    sm: "h-3.5 w-3.5",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className={cn(
              "group flex items-center justify-center rounded-xl border border-border/50 bg-background/50 text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:shadow-lg hover:shadow-primary/10",
              sizeClasses[size]
            )}
          >
            <Icon className={cn("transition-transform group-hover:scale-110", iconSizes[size])} />
          </a>
        );
      })}
    </div>
  );
}
