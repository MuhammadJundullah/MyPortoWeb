import { z } from "zod";

const pagination = z.object({
  skip: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().max(1_000_000)).optional(),
  take: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().min(1).max(100)).optional(),
});

// Keep existing full-list clients working when neither option is supplied.
export function readPagination(params: URLSearchParams) {
  if (!params.has("skip") && !params.has("take")) return {};
  const parsed = pagination.safeParse({
    skip: params.get("skip") ?? undefined,
    take: params.get("take") ?? "25",
  });
  return parsed.success ? parsed.data : null;
}
