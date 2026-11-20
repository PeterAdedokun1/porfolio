import Image from "next/image";
import AdirePattern from "./AdirePattern";

type ProjectImageProps = {
  src: string | null;
  name: string;
  sizes: string;
  priority?: boolean;
  /** Text for the dye that floods the image on hover (motion only). */
  hoverLabel?: string;
};

export default function ProjectImage({ src, name, sizes, priority, hoverLabel }: ProjectImageProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-card ring-1 ring-inset ring-line">
      {src ? (
        <Image
          src={src}
          alt={`Screenshot of ${name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      ) : (
        <div className="flex h-full items-end bg-dye p-5 text-dye-ink">
          <AdirePattern className="absolute inset-0 h-full w-full opacity-60" />
          <p className="relative rounded-full bg-[#0E1438]/80 px-3.5 py-1.5 text-sm text-white">
            Private client project
          </p>
        </div>
      )}
      {hoverLabel && (
        <div
          data-dye-overlay
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#161D4F]/85 backdrop-blur-[2px] [clip-path:circle(0%_at_50%_50%)]"
        >
          <span
            data-dye-label
            className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-3 font-display text-lg font-bold text-[#161D4F] [font-stretch:88%]"
          >
            {hoverLabel} ↗
          </span>
        </div>
      )}
    </div>
  );
}
