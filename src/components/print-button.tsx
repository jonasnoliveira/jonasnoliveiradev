"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton({ label }: { label: string }) {
  return (
    <Button variant="outline" size="sm" aria-label={label} title={label} onClick={() => window.print()}>
      <Printer /> <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
