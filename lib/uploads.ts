import { z } from "zod";

const allowedExtensions = [".json", ".yaml", ".yml"];
const maxSizeBytes = 2 * 1024 * 1024;

export const fileSchema = z.object({
  name: z.string(),
  size: z.number().max(maxSizeBytes),
  type: z.string().optional()
});

export function validateFile(file: File) {
  const parsed = fileSchema.safeParse({
    name: file.name,
    size: file.size,
    type: file.type
  });
  if (!parsed.success) {
    return { ok: false, error: "File is too large or invalid." };
  }
  const lower = file.name.toLowerCase();
  if (!allowedExtensions.some((ext) => lower.endsWith(ext))) {
    return { ok: false, error: "Only JSON or YAML OpenAPI files are supported." };
  }
  return { ok: true };
}
