import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslations } from "@/i18n/context";
import {
  findActiveDiscountCode,
  normalizeDiscountInput,
  readStoredDiscountCode,
  writeStoredDiscountCode,
  type ShopDiscountCode,
} from "@/lib/discount-codes";
import { cn } from "@/lib/utils";

let appliedCode = "";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setAppliedCode(code: string) {
  const next = findActiveDiscountCode(code)?.code ?? "";
  appliedCode = next;
  writeStoredDiscountCode(next);
  emit();
}

export function useAppliedDiscountCode() {
  useEffect(() => {
    setAppliedCode(readStoredDiscountCode());
  }, []);

  const applied = useSyncExternalStore(subscribe, () => appliedCode, () => "");
  const discount = applied ? findActiveDiscountCode(applied) : null;

  const apply = (input: string): ShopDiscountCode | null => {
    const match = findActiveDiscountCode(input);
    setAppliedCode(match?.code ?? "");
    return match;
  };

  const clear = () => setAppliedCode("");

  return { applied, discount, apply, clear };
}

export function DiscountCodeField({
  className,
}: {
  className?: string;
}) {
  const t = useTranslations("shop");
  const { applied, discount, apply, clear } = useAppliedDiscountCode();
  const [value, setValue] = useState(applied);
  const [error, setError] = useState("");

  useEffect(() => {
    setValue(applied);
  }, [applied]);

  const submit = () => {
    const next = normalizeDiscountInput(value);
    if (!next) {
      clear();
      setError("");
      return;
    }
    const match = apply(next);
    if (!match) {
      setError(t("cart.discountInvalid"));
      return;
    }
    setError("");
  };

  return (
    <div className={cn("space-y-2", className)}>
      <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-brand-black/45">
        {t("cart.discountCode")}
      </p>
      {discount ? (
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-brand-pink-light px-3 py-2">
          <p className="font-body text-sm font-semibold text-brand-black">
            {discount.code}
            <span className="ml-2 font-medium text-brand-black/60">−{discount.percentOff}%</span>
          </p>
          <button
            type="button"
            className="font-body text-xs text-brand-black/50 hover:text-brand-black"
            onClick={() => {
              clear();
              setValue("");
              setError("");
            }}
          >
            {t("cart.discountRemove")}
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                submit();
              }
            }}
            placeholder={t("cart.discountPlaceholder")}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 rounded-2xl border border-brand-pink-light bg-white px-3 py-2 font-body text-sm uppercase tracking-wide text-brand-black outline-none focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/20"
          />
          <button
            type="button"
            onClick={submit}
            className="shrink-0 rounded-2xl bg-brand-black px-3 py-2 font-body text-xs font-semibold text-white"
          >
            {t("cart.discountApply")}
          </button>
        </div>
      )}
      {error ? <p className="font-body text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
