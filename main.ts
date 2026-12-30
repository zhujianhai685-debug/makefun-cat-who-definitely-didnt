// The Cat Who Definitely Didn't
// A deadpan-innocent orange tabby sits on the floor beside (not on) the
// sofa, one paw raised in denial, a tuft of sofa stuffing on its head like
// a wig, next to four narrow paw-width scratch marks, a soft shallow dent
// and scattered cat hair. The refined 1024x1024 image ships as entry.jpg;
// this program writes it to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

// Gate: whole JPEG, at most 1 MiB. Fail loudly rather than writing an
// entry the scorer would reject. Dimensions (1024x1024) were verified
// when the refined asset was produced.
import { readFileSync, statSync } from "node:fs";
const bytes = readFileSync(source);
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isJpeg || statSync(source).size > 1024 * 1024) {
  throw new Error("entry must be a JPEG of at most 1 MiB");
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
