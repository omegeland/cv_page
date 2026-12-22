import type { CSSProperties } from "react";
import { brandColours, getSkillIcon } from "@/lib/icons/skillIcons";

export function SkillIcon({ name }: { name: string }) {
  const icon = getSkillIcon(name);
  if (!icon) return null;
  const colours = icon.hex && brandColours(icon.hex);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      className="skill-icon shrink-0 text-muted"
      style={
        colours
          ? ({
              "--skill-dark": colours.dark,
              "--skill-light": colours.light,
            } as CSSProperties)
          : undefined
      }
    >
      {icon.hex ? (
        <path d={icon.path} />
      ) : (
        <path
          d={icon.path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
