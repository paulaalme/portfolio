import { ImageIcon } from "lucide-react";

type Props = {
  label?: string;
  className?: string;
  aspect?: string;
};

/**
 * Discreet placeholder to reserve space for images, diagrams, flows,
 * wireframes, dashboards and prototypes that will be added later in Figma.
 */
export function ImagePlaceholder({
  label = "Espaço reservado para imagem",
  className = "",
  aspect = "aspect-video",
}: Props) {
  return (
    <div
      className={`${aspect} w-full rounded-2xl border border-dashed border-border bg-muted/40 flex flex-col items-center justify-center gap-2 text-muted-foreground ${className}`}
      role="img"
      aria-label={label}
    >
      <ImageIcon className="size-6 opacity-60" strokeWidth={1.5} />
      <span className="text-sm px-4 text-center">{label}</span>
    </div>
  );
}
