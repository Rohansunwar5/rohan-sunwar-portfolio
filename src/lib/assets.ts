import fs from "node:fs";
import path from "node:path";

export type Asset =
  | { kind: "video"; src: string; webm?: string; poster?: string }
  | { kind: "image"; src: string };

const STILLS = [".webp", ".png", ".jpg"];

/** Finds `public/<slot>.{mp4|webp|png|jpg}`; dropping a file in is all it takes to use it. */
export function resolveAsset(
  slot: string,
  publicDir = path.join(process.cwd(), "public")
): Asset | null {
  const has = (ext: string) => fs.existsSync(path.join(publicDir, slot + ext));
  const url = (ext: string) => `/${slot}${ext}`;
  const still = STILLS.find(has);

  if (has(".mp4")) {
    return {
      kind: "video",
      src: url(".mp4"),
      ...(has(".webm") && { webm: url(".webm") }),
      ...(still && { poster: url(still) }),
    };
  }
  return still ? { kind: "image", src: url(still) } : null;
}
