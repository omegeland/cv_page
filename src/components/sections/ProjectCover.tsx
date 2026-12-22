import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/content";

/** Up to two capitals: first letters of the first two words, or the first two letters of one word. */
export function initials(title: string) {
  const words = title.match(/[\p{L}\p{N}]+/gu) ?? [];
  const letters =
    words.length > 1
      ? words
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
      : (words[0] ?? "").slice(0, 2);
  return letters.toUpperCase();
}

/** Same title, same angle: a stable per-project gradient without any asset. */
function angleFor(title: string) {
  let hash = 0;
  for (const char of title) hash = (hash * 31 + char.codePointAt(0)!) % 1000;
  return 110 + (hash % 100);
}

export function ProjectCover({
  cover,
  title,
  compact = false,
}: {
  cover: Project["cover"];
  /** Seeds the fallback's initials and gradient angle. */
  title?: string;
  compact?: boolean;
}) {
  return (
    <div className="cover">
      {cover ? (
        <Image
          {...cover}
          src={(process.env.BASE_PATH ?? "") + cover.src}
          alt={cover.alt}
          className={`cover-media ${compact ? "h-38 w-full object-cover" : "h-auto w-full"}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="cover-media cover-generated bg-cover-placeholder h-38"
          style={
            { "--cover-angle": `${angleFor(title ?? "")}deg` } as CSSProperties
          }
        >
          {title && <span>{initials(title)}</span>}
        </div>
      )}
    </div>
  );
}
