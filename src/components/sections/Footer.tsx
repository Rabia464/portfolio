"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { profile } from "@/data/profile";
import { footerLinks } from "@/data/navigation";
import { socials } from "@/data/socials";
import { SocialIcons } from "@/components/shared/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/50">
      <div className="container-narrow section-padding !py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-xl font-bold">
              {profile.name.split(" ")[0]}
              <span className="gradient-text">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground">{profile.tagline}</p>
            <div className="mt-6">
              <SocialIcons links={socials} size="sm" />
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest">Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest">Connect</h4>
            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Built with <Heart className="h-3 w-3 text-red-500" /> using Next.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
