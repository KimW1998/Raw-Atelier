import stored from "../data/discount-codes.json";
import { clampSalePercent } from "./sale-pricing";

export interface ShopDiscountCode {
  id: string;
  code: string;
  enabled: boolean;
  percentOff: number;
  endsOn: string;
}

const STORAGE_KEY = "raw-atelier-discount-code";

export function normalizeDiscountInput(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

export function normalizeShopDiscountCode(value: unknown): ShopDiscountCode | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const code = normalizeDiscountInput(typeof raw.code === "string" ? raw.code : "");
  if (!code) return null;
  const id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : `code-${code.toLowerCase()}`;
  return {
    id,
    code,
    enabled: raw.enabled !== false,
    percentOff: clampSalePercent(Number(raw.percentOff) || 0),
    endsOn: typeof raw.endsOn === "string" ? raw.endsOn : "",
  };
}

export function normalizeShopDiscountCodes(value: unknown): ShopDiscountCode[] {
  const list = Array.isArray(value)
    ? value
    : value && typeof value === "object" && Array.isArray((value as { codes?: unknown }).codes)
      ? (value as { codes: unknown[] }).codes
      : [];
  const seen = new Set<string>();
  const codes: ShopDiscountCode[] = [];
  for (const item of list) {
    const next = normalizeShopDiscountCode(item);
    if (!next || seen.has(next.code)) continue;
    seen.add(next.code);
    codes.push(next);
  }
  return codes;
}

export const SHOP_DISCOUNT_CODES = normalizeShopDiscountCodes(stored);

export function getShopDiscountCodes(): ShopDiscountCode[] {
  return SHOP_DISCOUNT_CODES;
}

export function isDiscountCodeActive(code: ShopDiscountCode, now = new Date()): boolean {
  if (!code.enabled || code.percentOff <= 0) return false;
  const until = code.endsOn.trim();
  if (!until) return true;
  const end = new Date(`${until}T23:59:59`);
  return Number.isFinite(end.getTime()) && now.getTime() <= end.getTime();
}

export function findActiveDiscountCode(
  input: string,
  codes: ShopDiscountCode[] = getShopDiscountCodes(),
): ShopDiscountCode | null {
  const needle = normalizeDiscountInput(input);
  if (!needle) return null;
  return (
    codes.find((code) => code.code === needle && isDiscountCodeActive(code)) ?? null
  );
}

export function applyPercentOffCents(cents: number, percentOff: number): number {
  const percent = clampSalePercent(percentOff);
  if (percent <= 0) return Math.max(0, Math.round(cents));
  return Math.max(0, Math.round((cents * (100 - percent)) / 100));
}

export function discountAmountCents(subtotal: number, percentOff: number): number {
  return Math.max(0, Math.round(subtotal) - applyPercentOffCents(subtotal, percentOff));
}

export function readStoredDiscountCode(): string {
  if (typeof window === "undefined") return "";
  try {
    return normalizeDiscountInput(window.sessionStorage.getItem(STORAGE_KEY) || "");
  } catch {
    return "";
  }
}

export function writeStoredDiscountCode(code: string) {
  if (typeof window === "undefined") return;
  const next = normalizeDiscountInput(code);
  try {
    if (next) window.sessionStorage.setItem(STORAGE_KEY, next);
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
