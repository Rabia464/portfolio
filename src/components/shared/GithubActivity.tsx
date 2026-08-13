"use client";

import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export function GithubActivity() {
  const explicitTheme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#f2e8de', '#d1a88b', '#a8714b', '#783614', '#3d1400'],
  };

  return (
    <motion.div
      variants={fadeInUp}
      className="mt-10 overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-6 shadow-lg backdrop-blur-md"
    >
      <div className="flex justify-center overflow-x-auto pb-2">
        <GitHubCalendar
          username="Rabia464"
          colorScheme="dark"
          theme={explicitTheme}
          showTotalCount={false}
          showWeekdayLabels={true}
          blockSize={12}
          blockMargin={4}
          fontSize={12}
        />
      </div>
    </motion.div>
  );
}
