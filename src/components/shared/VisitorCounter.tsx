"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitor", { method: "POST" })
      .then((res) => res.json())
      .then((data) => setCount(data.count))
      .catch(() => setCount(null));
  }, []);

  if (count === null) return null;

  return (
    <Reveal>
      <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
        <Eye className="h-4 w-4" />
        <span>{count.toLocaleString()} visitors</span>
      </div>
    </Reveal>
  );
}
