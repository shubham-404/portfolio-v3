export const projects: Array<{
  slug: string;
  title: string;
  summary?: string;
  description?: string;
}>;
export const slugs: string[];
export function renderHome(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderDetail(
  slug: string,
  o?: { staticMode?: boolean; detail?: boolean },
): string | null;
