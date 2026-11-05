import stored from "@/data/shop-categories.json";
import type { Locale } from "@/i18n/context";
import { useStudioPreview } from "@/lib/studio-preview";

export type ShopCategoryKind = "products" | "digitalGroup" | "madeToOrder";
export type ShopOverviewSize = "featured" | "standard" | "wide" | "none";
export type ShopProductTypeHint = "physical" | "digital";

export interface LocaleText {
  nl: string;
  en: string;
}

export interface ShopCategory {
  id: string;
  kind: ShopCategoryKind;
  productType?: ShopProductTypeHint;
  groupId?: string;
  overview: ShopOverviewSize;
  locked?: boolean;
  eyebrow: LocaleText;
  title: LocaleText;
  description: LocaleText;
  emptyNote?: LocaleText;
}

function asText(value: unknown, fallback = ""): LocaleText {
  const raw = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    nl: typeof raw.nl === "string" ? raw.nl : fallback,
    en: typeof raw.en === "string" ? raw.en : fallback,
  };
}

function asOverview(value: unknown): ShopOverviewSize {
  if (value === "featured" || value === "standard" || value === "wide" || value === "none") {
    return value;
  }
  return "standard";
}

function asKind(value: unknown): ShopCategoryKind {
  if (value === "digitalGroup" || value === "madeToOrder" || value === "products") return value;
  return "products";
}

export function normalizeShopCategory(value: unknown): ShopCategory | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const id = typeof raw.id === "string" ? raw.id.trim() : "";
  if (!id) return null;
  const kind = asKind(raw.kind);
  return {
    id,
    kind,
    productType:
      raw.productType === "digital" || raw.productType === "physical"
        ? raw.productType
        : kind === "products"
          ? "physical"
          : undefined,
    groupId: typeof raw.groupId === "string" ? raw.groupId : undefined,
    overview: asOverview(raw.overview),
    locked: Boolean(raw.locked),
    eyebrow: asText(raw.eyebrow, id),
    title: asText(raw.title, id),
    description: asText(raw.description),
    emptyNote: raw.emptyNote ? asText(raw.emptyNote) : undefined,
  };
}

export function normalizeShopCategories(value: unknown): ShopCategory[] {
  const list = Array.isArray(value)
    ? value
    : value && typeof value === "object" && Array.isArray((value as { categories?: unknown }).categories)
      ? (value as { categories: unknown[] }).categories
      : [];
  const seen = new Set<string>();
  const categories: ShopCategory[] = [];
  for (const item of list) {
    const category = normalizeShopCategory(item);
    if (!category || seen.has(category.id)) continue;
    seen.add(category.id);
    categories.push(category);
  }
  return categories;
}

export const SHOP_CATEGORIES = normalizeShopCategories(stored);

export function getShopCategories(): ShopCategory[] {
  return SHOP_CATEGORIES;
}

export function useShopCategories(): ShopCategory[] {
  const studio = useStudioPreview();
  return studio?.shopCategories ?? SHOP_CATEGORIES;
}

export function categoryLabel(category: ShopCategory, locale: Locale): string {
  return category.title[locale] || category.title.nl || category.id;
}

export function categoryEyebrow(category: ShopCategory, locale: Locale): string {
  return category.eyebrow[locale] || category.eyebrow.nl || categoryLabel(category, locale);
}

export function getCategoryById(
  id: string | null | undefined,
  categories: ShopCategory[] = getShopCategories(),
): ShopCategory | undefined {
  if (!id) return undefined;
  return categories.find((category) => category.id === id);
}

export function getProductCategories(categories: ShopCategory[] = getShopCategories()): ShopCategory[] {
  return categories.filter((category) => category.kind === "products");
}

export function getOverviewCategories(categories: ShopCategory[] = getShopCategories()): ShopCategory[] {
  return categories.filter((category) => category.overview !== "none");
}

export function digitalPatternSectionIds(
  categories: ShopCategory[] = getShopCategories(),
): string[] {
  return getProductCategories(categories)
    .filter((category) => category.groupId === "digitalPatterns")
    .map((category) => category.id);
}

export function isDigitalPatternSection(
  section: string | undefined,
  categories: ShopCategory[] = getShopCategories(),
): boolean {
  return Boolean(section && digitalPatternSectionIds(categories).includes(section));
}

export function isProductSectionId(
  value: string | null | undefined,
  categories: ShopCategory[] = getShopCategories(),
): boolean {
  return Boolean(value && getProductCategories(categories).some((category) => category.id === value));
}

export function isShopTabId(
  value: string | null | undefined,
  categories: ShopCategory[] = getShopCategories(),
): boolean {
  if (!value) return false;
  if (value === "madeToOrder") return categories.some((category) => category.kind === "madeToOrder");
  return isProductSectionId(value, categories);
}

export function firstDigitalSectionId(categories: ShopCategory[] = getShopCategories()): string {
  return digitalPatternSectionIds(categories)[0] || "embroideryPatterns";
}

export function resolveShopTab(
  value: string | null | undefined,
  categories: ShopCategory[] = getShopCategories(),
): string | null {
  if (!value) return null;
  if (value === "digitalPatterns") return firstDigitalSectionId(categories);
  if (isShopTabId(value, categories)) return value;
  return null;
}

export function primaryToShopTab(
  primaryId: string,
  current: string,
  categories: ShopCategory[] = getShopCategories(),
): string {
  const category = getCategoryById(primaryId, categories);
  if (category?.kind === "digitalGroup") {
    const children = digitalPatternSectionIds(categories);
    if (children.includes(current)) return current;
    return children[0] || primaryId;
  }
  return primaryId;
}

export function isPrimaryTabActive(
  primaryId: string,
  activeTab: string,
  categories: ShopCategory[] = getShopCategories(),
): boolean {
  const category = getCategoryById(primaryId, categories);
  if (category?.kind === "digitalGroup") {
    return digitalPatternSectionIds(categories).includes(activeTab);
  }
  return activeTab === primaryId;
}

export function slugifyCategoryId(name: string, existing: string[]): string {
  const base =
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32) || "categorie";
  const reserved = new Set(["overview", "digitalPatterns", "madeToOrder", "cart", "success", "cancel", ...existing]);
  if (!reserved.has(base)) return base;
  let n = 2;
  while (reserved.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

export function overviewCropAspect(size: ShopOverviewSize): string {
  if (size === "featured") return "16/10";
  if (size === "wide") return "21/8";
  return "4/3";
}
