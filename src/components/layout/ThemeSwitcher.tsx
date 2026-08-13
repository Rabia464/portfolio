"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ThemeSwitcherProps {
  readingMode?: boolean;
  onToggleReadingMode?: () => void;
}

export function ThemeSwitcher({ readingMode, onToggleReadingMode }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();

  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        {onToggleReadingMode && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleReadingMode}
                aria-label="Toggle reading mode"
                className={readingMode ? "text-primary" : ""}
              >
                <BookOpen className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reading mode (⌘R)</TooltipContent>
          </Tooltip>
        )}

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle theme (⌘D)</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
