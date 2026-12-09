import tailwindColors from "tailwindcss/colors";
import { parseColor, type RGBA } from "../../../composables/useColorConverter";

/**
 * A preset written as any CSS color the converter reads (hex, rgb, hsl, oklch), or as a Tailwind
 * color: `blue` is `blue-500`, `blue-300` a given shade, `white` / `black` as they are.
 * Anything else (a typo, `transparent`, `current`) is `null`.
 */
export function resolvePreset(value: string): RGBA | null {
  const parsed = parseColor(value);
  if (parsed) return parsed;

  const [name, shade = "500"] = value.trim().split("-");
  const family = (tailwindColors as Record<string, string | Record<string, string>>)[name];
  const css = typeof family === "string" ? family : family?.[shade];
  return css ? parseColor(css) : null;
}
