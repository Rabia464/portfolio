"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends ButtonProps {
  href?: string;
  magneticStrength?: number;
}

export function MagneticButton({
  href,
  magneticStrength = 0.25,
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const { ref, position } = useMagnetic(magneticStrength);

  const style = {
    transform: `translate(${position.x}px, ${position.y}px)`,
  };

  if (href) {
    return (
      <motion.div style={style} ref={ref as React.Ref<HTMLDivElement>}>
        <Button asChild className={cn(className)} {...props}>
          <Link href={href}>{children}</Link>
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div style={style} ref={ref as React.Ref<HTMLDivElement>}>
      <Button className={cn(className)} {...props}>
        {children}
      </Button>
    </motion.div>
  );
}
