import { navigation } from "./navigation";
import { profile } from "./profile";
import type { CommandItem } from "@/types";

export const commandItems: CommandItem[] = [
  ...navigation.map((item) => ({
    id: item.href.replace("#", "").replace("/", ""),
    label: `Go to ${item.label}`,
    href: item.href.startsWith("#") ? item.href : item.href,
    keywords: [item.label.toLowerCase()],
    group: "Navigation",
  })),
  {
    id: "theme-toggle",
    label: "Toggle Theme",
    action: "toggle-theme",
    keywords: ["dark", "light", "mode"],
    group: "Actions",
  },
  {
    id: "reading-mode",
    label: "Toggle Reading Mode",
    action: "toggle-reading-mode",
    keywords: ["focus", "reading"],
    group: "Actions",
  },
  {
    id: "resume",
    label: "Download Resume",
    href: profile.resumeUrl,
    keywords: ["cv", "pdf"],
    group: "Actions",
  },
  {
    id: "email",
    label: "Send Email",
    href: `mailto:${profile.email}`,
    keywords: ["contact", "mail"],
    group: "Actions",
  },
  {
    id: "github",
    label: "View GitHub Profile",
    href: "https://github.com/Rabia464",
    keywords: ["code", "repos"],
    group: "Social",
  },
];
