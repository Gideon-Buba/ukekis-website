import fs from "node:fs";
import path from "node:path";
import { SCREENS } from "./site";

/**
 * Which screenshots exist in public/ right now. Checked on the server at
 * build/render time, so the phone frames can show a labelled placeholder
 * instead of a broken image for screens that haven't been added yet.
 */
export function availableScreens(): string[] {
  const publicDir = path.join(process.cwd(), "public");
  return Object.values(SCREENS)
    .map((s) => s.src)
    .filter((src) => fs.existsSync(path.join(publicDir, src)));
}
