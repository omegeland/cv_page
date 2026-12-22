import { getPaletteActions } from "@/lib/palette/actions";
import { paletteLabels } from "@/lib/palette/labels";
import type { Locale } from "@/site.config";
import { PaletteDialog } from "./PaletteDialog";

export function CommandPalette({ locale }: { locale: Locale }) {
  return (
    <PaletteDialog
      actions={getPaletteActions(locale)}
      labels={paletteLabels[locale]}
    />
  );
}
