import type { WorksWheelItem } from "@/components/ui/works-wheel";
import type { CollapsingCard } from "@/components/ui/collapsing-cards";

export const projects: Array<{
  slug: string;
  title: string;
  summary?: string;
  description?: string;
}>;
export const slugs: string[];
export function renderHeader(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderHeroUnderHeader(): string;
export function renderHeroUnderBottom(): string;
export function renderHeroFront(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderHeroSeam(): string;
export function topFiveCards(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): CollapsingCard[];
export function renderHero(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderWorkThreshold(): string;
export function renderSkills(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderAbout(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderContact(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderExtras(): string;
export function workWheelItems(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): WorksWheelItem[];
export function renderHome(o?: {
  staticMode?: boolean;
  detail?: boolean;
}): string;
export function renderDetail(
  slug: string,
  o?: { staticMode?: boolean; detail?: boolean },
): string | null;
