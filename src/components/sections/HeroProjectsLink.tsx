"use client";

import { focusTarget } from "@/components/layout/helpers";
import { LinkButton } from "@/components/ui/Button";

export function HeroProjectsLink({ label }: { label: string }) {
  return (
    <LinkButton
      href="#projects"
      variant="secondary"
      onClick={() => focusTarget("projects")}
    >
      {label}
    </LinkButton>
  );
}
