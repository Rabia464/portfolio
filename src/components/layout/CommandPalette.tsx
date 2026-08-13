"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  Search,
  FileText,
  Moon,
  Sun,
  BookOpen,
  Mail,
  Github,
  ArrowRight,
} from "lucide-react";
import { commandItems } from "@/data/commands";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleReadingMode?: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onToggleReadingMode,
}: CommandPaletteProps) {
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  const handleSelect = useCallback(
    (value: string) => {
      const item = commandItems.find((i) => i.id === value);
      if (!item) return;

      if (item.action === "toggle-theme") {
        setTheme(theme === "dark" ? "light" : "dark");
      } else if (item.action === "toggle-reading-mode") {
        onToggleReadingMode?.();
      } else if (item.href) {
        if (item.href.startsWith("#")) {
          document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
        } else if (item.href.startsWith("mailto:")) {
          window.location.href = item.href;
        } else {
          router.push(item.href);
        }
      }

      onOpenChange(false);
    },
    [onOpenChange, onToggleReadingMode, router, setTheme, theme]
  );

  const searchResults = search
    ? [
        ...projects
          .filter(
            (p) =>
              p.title.toLowerCase().includes(search.toLowerCase()) ||
              p.techStack.some((t) => t.toLowerCase().includes(search.toLowerCase()))
          )
          .map((p) => ({
            id: `project-${p.id}`,
            label: p.title,
            group: "Projects",
            href: "#projects",
          })),
        ...blogPosts
          .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()))
          .map((b) => ({
            id: `blog-${b.slug}`,
            label: b.title,
            group: "Blog",
            href: `/blog/${b.slug}`,
          })),
      ]
    : [];

  const groups = Array.from(new Set(commandItems.map((i) => i.group)));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 shadow-2xl sm:max-w-lg">
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <Command.Input
              placeholder="Search pages, projects, blog..."
              value={search}
              onValueChange={setSearch}
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <Command.List className="max-h-[400px] overflow-y-auto p-2">
            <Command.Empty>No results found.</Command.Empty>

            {searchResults.length > 0 && (
              <Command.Group heading="Search Results">
                {searchResults.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={item.id}
                    onSelect={() => {
                      if (item.href.startsWith("#")) {
                        document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                      } else {
                        router.push(item.href);
                      }
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm aria-selected:bg-accent"
                  >
                    <ArrowRight className="h-4 w-4" />
                    {item.label}
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {groups.map((group) => (
              <Command.Group key={group} heading={group}>
                {commandItems
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <Command.Item
                      key={item.id}
                      value={item.id}
                      onSelect={handleSelect}
                      className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm aria-selected:bg-accent"
                    >
                      {item.action === "toggle-theme" && (
                        theme === "dark" ? (
                          <Sun className="h-4 w-4" />
                        ) : (
                          <Moon className="h-4 w-4" />
                        )
                      )}
                      {item.action === "toggle-reading-mode" && (
                        <BookOpen className="h-4 w-4" />
                      )}
                      {item.id === "resume" && <FileText className="h-4 w-4" />}
                      {item.id === "email" && <Mail className="h-4 w-4" />}
                      {item.id === "github" && <Github className="h-4 w-4" />}
                      {!item.action && item.id !== "resume" && item.id !== "email" && item.id !== "github" && (
                        <ArrowRight className="h-4 w-4" />
                      )}
                      {item.label}
                    </Command.Item>
                  ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
