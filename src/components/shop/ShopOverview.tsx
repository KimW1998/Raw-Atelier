import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "@/i18n/context";
import { FadeIn } from "@/components/animations/FadeIn";
import { PremiumImage } from "@/components/ui/PremiumImage";
import {
  getPrimaryTabCoverImages,
  type ShopCatalogProduct,
  type ShopPrimaryTabId,
} from "@/lib/shop";
import {
  categoryLabel,
  useShopCategories,
  type ShopCategory,
} from "@/lib/shop-categories";
import { cn } from "@/lib/utils";
import { usePageImages } from "@/lib/page-images";

function OverlayTile({
  category,
  products,
  onOpen,
}: {
  category: ShopCategory;
  products: ShopCatalogProduct[];
  onOpen: (tab: ShopPrimaryTabId) => void;
}) {
  const t = useTranslations("shopPage");
  const locale = useLocale();
  const categories = useShopCategories();
  const pageImages = usePageImages();
  const size = category.overview === "none" ? "standard" : category.overview;
  const cover = getPrimaryTabCoverImages(category.id, products, pageImages, categories)[0];

  return (
    <button
      type="button"
      onClick={() => onOpen(category.id)}
      className={cn(
        "group relative isolate overflow-hidden rounded-2xl text-left shadow-sm ring-1 ring-brand-pink-light/70 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-pink/10",
        size === "wide" && "md:col-span-2 lg:col-span-3",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          size === "featured" && "aspect-[4/3] md:aspect-[16/10]",
          size === "standard" && "aspect-[4/3]",
          size === "wide" && "aspect-[4/3] md:aspect-[21/8]",
        )}
      >
        {cover ? (
          <PremiumImage
            src={cover}
            alt=""
            fill
            sizes={size === "wide" ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
            className="transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-brand-pink-light" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-brand-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 md:p-6">
          <h3
            className={cn(
              "font-heading text-white",
              size === "standard" ? "text-base sm:text-xl" : "text-lg sm:text-xl md:text-2xl",
            )}
          >
            {categoryLabel(category, locale)}
          </h3>
          <span className="mt-1 hidden items-center gap-1 font-body text-sm font-semibold text-white sm:mt-2 sm:inline-flex">
            {t("home.cta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function ShopIntro() {
  const t = useTranslations("shopPage");
  const images = usePageImages();

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <FadeIn>
          <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-brand-pink-accent">
            {t("hero.eyebrow")}
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="font-heading text-3xl text-brand-black md:text-4xl lg:text-5xl">
            {t("hero.title")}
          </h1>
        </FadeIn>
        <FadeIn delay={0.16}>
          <p className="mt-4 max-w-lg font-body text-base leading-relaxed text-brand-black/70 md:text-lg">
            {t("hero.description")}
          </p>
        </FadeIn>
        <FadeIn delay={0.22}>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li className="rounded-full bg-white px-3 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-brand-black/70 ring-1 ring-brand-pink-light">
              {t("home.pointDigital")}
            </li>
            <li className="rounded-full bg-white px-3 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-brand-black/70 ring-1 ring-brand-pink-light">
              {t("home.pointPhysical")}
            </li>
            <li className="rounded-full bg-white px-3 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-brand-black/70 ring-1 ring-brand-pink-light">
              {t("home.pointCustom")}
            </li>
          </ul>
        </FadeIn>
      </div>
      <FadeIn delay={0.12} direction="left">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl shadow-sm sm:aspect-[4/3]">
          <PremiumImage
            src={images.shopHero}
            alt={t("hero.title")}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-[center_42%]"
          />
        </div>
      </FadeIn>
    </div>
  );
}

export function ShopOverview({
  products,
  onOpen,
  banner,
}: {
  products: ShopCatalogProduct[];
  onOpen: (tab: ShopPrimaryTabId) => void;
  banner?: ReactNode;
}) {
  const t = useTranslations("shopPage");
  const categories = useShopCategories().filter((category) => category.overview !== "none");
  const featured = categories.filter((category) => category.overview === "featured");
  const standard = categories.filter((category) => category.overview === "standard");
  const wide = categories.filter((category) => category.overview === "wide");

  return (
    <div>
      {banner ? <div className="mb-8">{banner}</div> : null}

      <div id="shop-categories">
        {featured.length ? (
          <>
            <h2 className="mb-4 font-heading text-2xl text-brand-black md:mb-5 md:text-4xl">
              {t("home.spotlight")}
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {featured.map((category) => (
                <OverlayTile key={category.id} category={category} products={products} onOpen={onOpen} />
              ))}
            </div>
          </>
        ) : null}

        {standard.length ? (
          <>
            <h2 className="mb-4 mt-10 font-heading text-2xl text-brand-black md:mb-5 md:mt-12 md:text-4xl">
              {t("home.more")}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {standard.map((category) => (
                <OverlayTile key={category.id} category={category} products={products} onOpen={onOpen} />
              ))}
            </div>
          </>
        ) : null}

        {wide.length ? (
          <div className={cn("grid", standard.length || featured.length ? "mt-5" : undefined)}>
            {wide.map((category) => (
              <OverlayTile key={category.id} category={category} products={products} onOpen={onOpen} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
