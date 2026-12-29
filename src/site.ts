import { existsSync } from "node:fs";
import { join } from "node:path";

// Resume links appear only once the PDF is actually in public/, so a click never fails.
export const resumeUrl = "/resume.pdf";
export const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
