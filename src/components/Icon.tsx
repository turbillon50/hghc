import { clsx } from "@/lib/cn";

interface IconProps {
  name: string;
  className?: string;
  fill?: boolean;
  size?: number;
}

/** Material Symbols (Outlined) glyph. Font is loaded in the root layout. */
export function Icon({ name, className, fill, size }: IconProps) {
  return (
    <span
      className={clsx("material-symbols-outlined", fill && "ms-fill", className)}
      style={size ? { fontSize: size, fontVariationSettings: `'opsz' ${size}` } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
