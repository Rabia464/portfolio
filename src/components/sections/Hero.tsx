"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { SocialIcons } from "@/components/shared/SocialIcons";
import { TypingEffect } from "@/components/shared/TypingEffect";
import { FloatingElements } from "@/components/effects/FloatingElements";
import { GithubActivity } from "@/components/shared/GithubActivity";
import { Badge } from "@/components/ui/badge";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const typingWords = [
  "AI Systems",
  "Computer Vision",
  "Deep Learning"
];

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center section-padding">
      <FloatingElements />

      <div className="container-narrow w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div className="order-2 lg:order-1">

            <motion.h1
              variants={fadeInUp}
              className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{profile.name.split(" ")[0]}</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-xl text-muted-foreground sm:text-2xl"
            >
              {profile.title}
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-6 h-8">
              <span className="text-lg text-muted-foreground">Building </span>
              <TypingEffect words={typingWords} className="text-lg font-medium" />
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground"
            >
              {profile.tagline}
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-4">
              <MagneticButton variant="gradient" size="lg" href="#projects">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="outline" size="lg" href={profile.resumeUrl}>
                <Download className="h-4 w-4" />
                Resume
              </MagneticButton>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-10">
              <SocialIcons links={socials} />
            </motion.div>
          </div>

          <motion.div
            variants={fadeInUp}
            className="relative order-1 flex justify-center lg:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[hsl(var(--gradient-start)/0.3)] to-[hsl(var(--gradient-end)/0.3)] blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border/50 shadow-2xl">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={400}
                  height={400}
                  className="aspect-square object-cover"
                  priority
                />
              </div>

            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-20 flex justify-center lg:mt-32">
          <GithubActivity />
        </motion.div>
      </div>
    </section>
  );
}
