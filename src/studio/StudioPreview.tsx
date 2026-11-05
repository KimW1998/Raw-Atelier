import { LocaleProvider, type Locale } from "@/i18n/context";
import { CartProvider } from "@/lib/cart";
import { RootLayout } from "@/layouts/RootLayout";
import { StudioPreviewProvider } from "@/lib/studio-preview";
import type { PortfolioItem } from "@/lib/portfolio";
import type { SaleSettings } from "@/lib/sale";
import type { PageImages } from "@/lib/page-images";
import type { ShopCategory } from "@/lib/shop-categories";
import type { ShopCatalogProduct } from "@/lib/shop";
import type { VacationSettings } from "@/lib/vacation";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import PortfolioPage from "@/pages/PortfolioPage";
import ShopPage from "@/pages/ShopPage";
import ProductPage from "@/pages/ProductPage";
import ContactPage from "@/pages/ContactPage";
import FaqPage from "@/pages/FaqPage";
import LegalPage from "@/pages/LegalPage";

function PreviewPage({ path }: { path: string }) {
  const shopProduct = path.match(/^\/shop\/([^/?#]+)/);
  const productId = shopProduct?.[1] ?? "";
  if (productId && !["cart", "success", "cancel"].includes(productId)) {
    return <ProductPage previewProductId={decodeURIComponent(productId)} />;
  }
  if (path === "/about") return <AboutPage />;
  if (path === "/services") return <ServicesPage />;
  if (path === "/portfolio") return <PortfolioPage />;
  if (path === "/shop" || path.startsWith("/shop?")) return <ShopPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/faq") return <FaqPage />;
  if (path === "/legal/terms") return <LegalPage kind="terms" />;
  if (path === "/legal/shipping") return <LegalPage kind="shipping" />;
  if (path === "/legal/privacy") return <LegalPage kind="privacy" />;
  if (path === "/legal/disclaimer") return <LegalPage kind="disclaimer" />;
  if (path === "/legal/cookies") return <LegalPage kind="cookies" />;
  return <HomePage />;
}

export function StudioPreview({
  locale,
  path,
  messages,
  portfolioItems,
  shopProducts,
  shopCategories,
  pageImages,
  vacation,
  sale,
  onPreviewLocale,
  onPreviewPath,
}: {
  locale: Locale;
  path: string;
  messages: Record<string, unknown>;
  portfolioItems: PortfolioItem[];
  shopProducts: ShopCatalogProduct[];
  shopCategories: ShopCategory[];
  pageImages: PageImages;
  vacation: VacationSettings;
  sale: SaleSettings;
  onPreviewLocale: (locale: Locale) => void;
  onPreviewPath: (path: string) => void;
}) {
  return (
    <div className="h-full overflow-auto bg-brand-offwhite" style={{ transform: "translateZ(0)" }}>
      <LocaleProvider locale={locale} messages={messages}>
        <CartProvider>
          <StudioPreviewProvider
            value={{
              disableSeo: true,
              previewLocale: locale,
              previewPath: path,
              setPreviewPath: onPreviewPath,
              setPreviewLocale: onPreviewLocale,
              portfolioItems,
              shopProducts,
              shopCategories,
              pageImages,
              vacation,
              sale,
            }}
          >
            <RootLayout>
              <PreviewPage path={path} />
            </RootLayout>
          </StudioPreviewProvider>
        </CartProvider>
      </LocaleProvider>
    </div>
  );
}
