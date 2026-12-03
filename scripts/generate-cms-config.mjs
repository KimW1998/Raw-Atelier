import fs from "fs";
import path from "path";
import yaml from "js-yaml";

const LOCALES = [
  { code: "nl", label: "Nederlands" },
  { code: "en", label: "English" },
];

function makeServiceFields(id, label) {
  return {
    label,
    name: id,
    widget: "object",
    fields: [
      { label: "Title", name: "title", widget: "string" },
      { label: "Short Description", name: "shortDescription", widget: "text" },
      { label: "Description", name: "description", widget: "text" },
      {
        label: "Benefits",
        name: "benefits",
        widget: "list",
        field: { label: "Benefit", name: "benefit", widget: "string" },
      },
      {
        label: "Process Steps",
        name: "process",
        widget: "list",
        field: { label: "Step", name: "step", widget: "string" },
      },
    ],
  };
}

const CONTENT_FILES = [
  {
    name: "global",
    label: "Site-instellingen",
    fields: [
      {
        label: "Brand",
        name: "brand",
        widget: "object",
        fields: [
          { label: "Name", name: "name", widget: "string" },
          { label: "Tagline", name: "tagline", widget: "string" },
        ],
      },
      {
        label: "Navigation",
        name: "nav",
        widget: "object",
        fields: [
          { label: "Home", name: "home", widget: "string" },
          { label: "About", name: "about", widget: "string" },
          { label: "Services", name: "services", widget: "string" },
          { label: "Portfolio", name: "portfolio", widget: "string" },
          { label: "Shop", name: "shop", widget: "string" },
          { label: "FAQ", name: "faq", widget: "string" },
          { label: "Contact", name: "contact", widget: "string" },
          { label: "Work With Me", name: "workWithMe", widget: "string" },
        ],
      },
      {
        label: "Footer",
        name: "footer",
        widget: "object",
        fields: [
          { label: "Description", name: "description", widget: "text" },
          { label: "Navigate", name: "navigate", widget: "string" },
          { label: "Get in Touch", name: "getInTouch", widget: "string" },
          { label: "Location", name: "location", widget: "string" },
          { label: "Handcrafted note", name: "handcrafted", widget: "string" },
          { label: "Rights", name: "rights", widget: "string" },
          { label: "Terms", name: "terms", widget: "string" },
          { label: "Shipping", name: "shipping", widget: "string" },
          { label: "Privacy", name: "privacy", widget: "string" },
          { label: "Disclaimer", name: "disclaimer", widget: "string" },
          { label: "Cookies", name: "cookies", widget: "string" },
          { label: "Cookie settings", name: "cookieSettings", widget: "string" },
          { label: "FAQ", name: "faq", widget: "string" },
        ],
      },
      {
        label: "Cookie banner",
        name: "cookies",
        widget: "object",
        fields: [
          { label: "Title", name: "title", widget: "string" },
          { label: "Text", name: "text", widget: "text" },
          { label: "Policy link", name: "policy", widget: "string" },
          { label: "Accept all", name: "acceptAll", widget: "string" },
          { label: "Necessary only", name: "necessaryOnly", widget: "string" },
          { label: "Customize", name: "customize", widget: "string" },
          { label: "Save", name: "save", widget: "string" },
          { label: "Necessary", name: "necessary", widget: "string" },
          { label: "Necessary help", name: "necessaryHelp", widget: "string" },
          { label: "Analytics", name: "analytics", widget: "string" },
          { label: "Analytics help", name: "analyticsHelp", widget: "string" },
        ],
      },
      {
        label: "Vacation banner",
        name: "vacation",
        widget: "object",
        fields: [
          { label: "Title", name: "title", widget: "string" },
          { label: "Until", name: "until", widget: "string", required: false },
          { label: "Message", name: "message", widget: "text" },
        ],
      },
      {
        label: "CTAs",
        name: "cta",
        widget: "object",
        fields: [
          { label: "Work With Me", name: "workWithMe", widget: "string" },
          { label: "View Portfolio", name: "viewPortfolio", widget: "string" },
          { label: "Get in Touch", name: "getInTouch", widget: "string" },
          { label: "Ready Title", name: "readyTitle", widget: "string" },
          { label: "Ready Description", name: "readyDescription", widget: "text" },
        ],
      },
    ],
  },
  {
    name: "home",
    label: "Home",
    fields: [
      {
        label: "Home",
        name: "home",
        widget: "object",
        fields: [
          {
            label: "Hero",
            name: "hero",
            widget: "object",
            fields: [
              { label: "Headline", name: "headline", widget: "string" },
              { label: "Introduction", name: "intro", widget: "text" },
            ],
          },
          {
            label: "Services Section",
            name: "services",
            widget: "object",
            fields: [
              { label: "Eyebrow", name: "eyebrow", widget: "string" },
              { label: "Title", name: "title", widget: "string" },
              { label: "Description", name: "description", widget: "text" },
            ],
          },
          {
            label: "About Preview",
            name: "about",
            widget: "object",
            fields: [
              { label: "Eyebrow", name: "eyebrow", widget: "string" },
              { label: "Title", name: "title", widget: "string" },
              { label: "Paragraph 1", name: "paragraph1", widget: "text" },
              { label: "Paragraph 2", name: "paragraph2", widget: "text" },
              { label: "Paragraph 3", name: "paragraph3", widget: "text", required: false },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "about",
    label: "Over mij",
    fields: [
      {
        label: "About",
        name: "about",
        widget: "object",
        fields: [
          {
            label: "Hero",
            name: "hero",
            widget: "object",
            fields: [
              { label: "Title", name: "title", widget: "string" },
              { label: "Description", name: "description", widget: "text" },
            ],
          },
          {
            label: "Story",
            name: "story",
            widget: "object",
            fields: [
              { label: "Eyebrow", name: "eyebrow", widget: "string" },
              { label: "Title", name: "title", widget: "string" },
              { label: "Paragraph 1", name: "paragraph1", widget: "text" },
              { label: "Paragraph 2", name: "paragraph2", widget: "text" },
            ],
          },
          {
            label: "Philosophy",
            name: "philosophy",
            widget: "object",
            fields: [
              { label: "Title", name: "title", widget: "string" },
              { label: "Description", name: "description", widget: "text" },
              { label: "Quote", name: "quote", widget: "text" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "services",
    label: "Diensten",
    fields: [
      {
        label: "Services Page",
        name: "servicesPage",
        widget: "object",
        fields: [
          {
            label: "Hero",
            name: "hero",
            widget: "object",
            fields: [
              { label: "Title", name: "title", widget: "string" },
              { label: "Description", name: "description", widget: "text" },
            ],
          },
        ],
      },
      {
        label: "Service Items",
        name: "services",
        widget: "object",
        fields: [
          makeServiceFields("live-events", "Live Events"),
          makeServiceFields("corporate", "Corporate"),
          makeServiceFields("gifts", "Gifts"),
          makeServiceFields("digitizing", "Digitizing"),
          makeServiceFields("fashion", "Sewing"),
        ],
      },
    ],
  },
  {
    name: "portfolio",
    label: "Portfolio-pagina",
    fields: [
      {
        label: "Portfolio Page",
        name: "portfolioPage",
        widget: "object",
        fields: [
          { label: "Eyebrow", name: "eyebrow", widget: "string" },
          { label: "Title", name: "title", widget: "string" },
          { label: "Description", name: "description", widget: "text" },
        ],
      },
      {
        label: "Categories",
        name: "portfolio",
        widget: "object",
        fields: [
          {
            label: "Category labels",
            name: "categories",
            widget: "object",
            fields: [
              { label: "All", name: "all", widget: "string" },
              { label: "Events", name: "events", widget: "string" },
              { label: "Corporate", name: "corporate", widget: "string" },
              { label: "Gifts", name: "gifts", widget: "string" },
              { label: "Sewing", name: "fashion", widget: "string" },
              { label: "Digitizing", name: "digitizing", widget: "string" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "legal",
    label: "Voorwaarden",
    fields: [
      {
        label: "Legal",
        name: "legal",
        widget: "object",
        fields: [
          { label: "Terms title", name: "termsTitle", widget: "string" },
          { label: "Terms", name: "terms", widget: "markdown" },
          { label: "Shipping title", name: "shippingTitle", widget: "string" },
          { label: "Shipping", name: "shipping", widget: "markdown" },
          { label: "Privacy title", name: "privacyTitle", widget: "string" },
          { label: "Privacy", name: "privacy", widget: "markdown" },
          { label: "Disclaimer title", name: "disclaimerTitle", widget: "string" },
          { label: "Disclaimer", name: "disclaimer", widget: "markdown" },
          { label: "Cookies title", name: "cookiesTitle", widget: "string" },
          { label: "Cookies", name: "cookies", widget: "markdown" },
        ],
      },
    ],
  },
  {
    name: "faq",
    label: "FAQ",
    fields: [
      {
        label: "FAQ Page",
        name: "faqPage",
        widget: "object",
        fields: [
          { label: "Eyebrow", name: "eyebrow", widget: "string" },
          { label: "Title", name: "title", widget: "string" },
          { label: "Description", name: "description", widget: "text" },
          {
            label: "Questions",
            name: "items",
            widget: "object",
            fields: ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((id) => ({
              label: `Question ${id}`,
              name: id,
              widget: "object",
              fields: [
                { label: "Question", name: "question", widget: "string" },
                { label: "Answer", name: "answer", widget: "text" },
              ],
            })),
          },
        ],
      },
    ],
  },
  {
    name: "contact",
    label: "Contact",
    fields: [
      {
        label: "Contact Page",
        name: "contactPage",
        widget: "object",
        fields: [
          {
            label: "Hero",
            name: "hero",
            widget: "object",
            fields: [
              { label: "Title", name: "title", widget: "string" },
              { label: "Description", name: "description", widget: "text" },
            ],
          },
          {
            label: "Form",
            name: "form",
            widget: "object",
            fields: [
              { label: "Name", name: "name", widget: "string" },
              { label: "Email", name: "email", widget: "string" },
              { label: "Message", name: "message", widget: "string" },
              { label: "Send Button", name: "send", widget: "string" },
              { label: "Thank You Title", name: "thankYouTitle", widget: "string" },
              { label: "Thank You Description", name: "thankYouDescription", widget: "text" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "shared",
    label: "Reviews & FAQ",
    fields: [
      {
        label: "Testimonials",
        name: "testimonials",
        widget: "object",
        fields: ["1", "2", "3"].map((id) => ({
          label: `Testimonial ${id}`,
          name: id,
          widget: "object",
          fields: [
            { label: "Quote", name: "quote", widget: "text" },
            { label: "Author", name: "author", widget: "string" },
            { label: "Role", name: "role", widget: "string" },
            { label: "Company", name: "company", widget: "string", required: false },
          ],
        })),
      },
      {
        label: "FAQ",
        name: "faq",
        widget: "object",
        fields: ["1", "2", "3", "4", "5"].map((id) => ({
          label: `Question ${id}`,
          name: id,
          widget: "object",
          fields: [
            { label: "Question", name: "question", widget: "string" },
            { label: "Answer", name: "answer", widget: "text" },
          ],
        })),
      },
      {
        label: "Process Steps",
        name: "process",
        widget: "object",
        fields: ["1", "2", "3", "4"].map((id) => ({
          label: `Step ${id}`,
          name: id,
          widget: "object",
          fields: [
            { label: "Title", name: "title", widget: "string" },
            { label: "Description", name: "description", widget: "text" },
          ],
        })),
      },
    ],
  },
];

function contentFilesFor(locale) {
  return CONTENT_FILES.map((file) => ({
    label: file.label,
    name: `${locale.code}-${file.name}`,
    file: `content/${locale.code}/${file.name}.yaml`,
    fields: file.fields,
  }));
}

function buildConfig(backend) {
  return {
    backend,
    locale: "nl",
    site_url: "https://www.rawatelier.nl",
    display_url: "https://www.rawatelier.nl",
    logo: {
      src: "/images/brand/raw-atelier-logo.png",
      show_in_header: true,
    },
    media_folder: "public/images/uploads",
    public_folder: "/images/uploads",
    collections: [
      {
        name: "portfolio-items",
        label: "Portfolio",
        label_singular: "Portfolio-item",
        description: "Foto's en titels voor de portfolio-pagina en de homepage.",
        files: [
          {
            label: "Alle items",
            name: "portfolio-items",
            file: "content/portfolio-items.yaml",
            fields: [
              {
                label: "Items",
                name: "items",
                widget: "list",
                label_singular: "item",
                summary: "{{fields.title.nl}}",
                collapsed: true,
                minimize_collapsed: true,
                add_to_top: true,
                fields: [
                  { label: "Foto", name: "image", widget: "image" },
                  {
                    label: "Titel",
                    name: "title",
                    widget: "object",
                    fields: [
                      { label: "Nederlands", name: "nl", widget: "string" },
                      { label: "English", name: "en", widget: "string" },
                    ],
                  },
                  {
                    label: "Categorie",
                    name: "category",
                    widget: "select",
                    options: [
                      { label: "Events", value: "events" },
                      { label: "Zakelijk", value: "corporate" },
                      { label: "Cadeaus", value: "gifts" },
                      { label: "Mode", value: "fashion" },
                      { label: "Digitizen", value: "digitizing" },
                    ],
                  },
                  {
                    label: "Vorm van de foto",
                    name: "aspect",
                    widget: "select",
                    options: [
                      { label: "Liggend", value: "wide" },
                      { label: "Staand", value: "tall" },
                      { label: "Vierkant", value: "square" },
                    ],
                  },
                  { label: "Ook op de homepage", name: "featured", widget: "boolean", default: false },
                  { label: "ID", name: "id", widget: "string", hint: "Korte slug, bijv. balloon-gift" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "shop-catalog",
        label: "Shop",
        description: "Producten in de webshop: foto, prijs, NL/EN teksten.",
        files: [
          {
            label: "Alle producten",
            name: "shop-catalog",
            file: "src/data/shop-catalog.json",
            format: "json",
            fields: [
              {
                label: "Producten",
                name: "products",
                widget: "list",
                label_singular: "product",
                summary: "{{fields.name.nl}}",
                collapsed: true,
                minimize_collapsed: true,
                add_to_top: true,
                fields: [
                  { label: "Hoofdfoto", name: "image", widget: "image" },
                  {
                    label: "Extra foto's",
                    name: "images",
                    widget: "list",
                    required: false,
                    field: { label: "Foto", widget: "image" },
                    hint: "Extra productfoto's. De hoofdfoto staat hierboven.",
                  },
                  {
                    label: "Naam",
                    name: "name",
                    widget: "object",
                    fields: [
                      { label: "Nederlands", name: "nl", widget: "string" },
                      { label: "English", name: "en", widget: "string" },
                    ],
                  },
                  {
                    label: "Beschrijving",
                    name: "description",
                    widget: "object",
                    fields: [
                      { label: "Nederlands", name: "nl", widget: "text" },
                      { label: "English", name: "en", widget: "text" },
                    ],
                  },
                  { label: "Prijs op de site", name: "priceLabel", widget: "string", hint: "Bijv. € 35,00" },
                  { label: "Prijs in centen", name: "priceCents", widget: "number", value_type: "int", hint: "3500 = € 35,00" },
                  {
                    label: "Type",
                    name: "type",
                    widget: "select",
                    options: [
                      { label: "Fysiek (verzending NL)", value: "physical" },
                      { label: "Digitaal (PDF)", value: "digital" },
                    ],
                  },
                  {
                    label: "Tab in de shop",
                    name: "section",
                    widget: "select",
                    options: [
                      { label: "Baby cadeaus", value: "babyGifts" },
                      { label: "Keychains", value: "keychains" },
                      { label: "Patches", value: "patches" },
                      { label: "Tassen", value: "pouches" },
                      { label: "Oorbellen", value: "nieuwe-categorie" },
                      { label: "Haarstrikken", value: "hairBows" },
                      { label: "Borduurringen", value: "embroideryHoops" },
                      { label: "Borduurpatronen (PDF)", value: "embroideryPatterns" },
                      { label: "Naaitpatronen (PDF)", value: "sewingPatterns" },
                    ],
                  },
                  { label: "Voorraad", name: "stock", widget: "number", value_type: "int", required: false, hint: "Leeg = onbeperkt. 0 = uitverkocht." },
                  { label: "Personalisatie nodig", name: "personalization", widget: "boolean", default: false },
                  {
                    label: "Shop-opties",
                    name: "options",
                    widget: "list",
                    required: false,
                    collapsed: true,
                    label_singular: "optie",
                    hint: "Stof, hardware, maat, naam, notitie, prijs per letter of bundelkorting (4/6 stuks).",
                    fields: [
                      { label: "ID", name: "id", widget: "string" },
                      {
                        label: "Type",
                        name: "type",
                        widget: "select",
                        options: [
                          { label: "Stof (fotovakjes)", value: "fabric" },
                          { label: "Hardware (kleurvakjes)", value: "hardware" },
                          { label: "Maat (prijs per maat)", value: "size" },
                          { label: "Extra (plusprijs)", value: "addon" },
                          { label: "Naamveld", value: "name" },
                          { label: "Extra notitie", value: "note" },
                          { label: "Prijs per letter", value: "letters" },
                          { label: "Bundelkorting", value: "bundle" },
                        ],
                      },
                      { label: "Verplicht", name: "required", widget: "boolean", default: true },
                      {
                        label: "Label",
                        name: "label",
                        widget: "object",
                        fields: [
                          { label: "Nederlands", name: "nl", widget: "string" },
                          { label: "English", name: "en", widget: "string" },
                        ],
                      },
                      { label: "Prijs per letter in centen", name: "pricePerLetterCents", widget: "number", value_type: "int", required: false },
                      { label: "Vanaf aantal letters", name: "minLetters", widget: "number", value_type: "int", required: false },
                      { label: "Max aantal letters", name: "maxLetters", widget: "number", value_type: "int", required: false },
                      {
                        label: "Keuzes (stof of hardware)",
                        name: "choices",
                        widget: "list",
                        required: false,
                        collapsed: true,
                        fields: [
                          { label: "ID", name: "id", widget: "string" },
                          {
                            label: "Naam",
                            name: "label",
                            widget: "object",
                            fields: [
                              { label: "Nederlands", name: "nl", widget: "string" },
                              { label: "English", name: "en", widget: "string" },
                            ],
                          },
                          { label: "Foto", name: "image", widget: "image", required: false },
                          { label: "Kleur (hex)", name: "color", widget: "string", required: false, hint: "Bijv. #C5A572" },
                          { label: "Aantal stuks (bundel)", name: "quantity", widget: "number", value_type: "int", required: false },
                          { label: "Totaalprijs bundel in centen", name: "priceCents", widget: "number", value_type: "int", required: false },
                        ],
                      },
                    ],
                  },
                  { label: "Link naar PDF (optioneel)", name: "digitalFile", widget: "string", required: false },
                  { label: "ID", name: "id", widget: "string" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "site-content-nl",
        label: "Teksten (NL)",
        description: "Alle Nederlandse pagina's, knoppen en menu's.",
        files: contentFilesFor(LOCALES[0]),
      },
      {
        name: "site-content-en",
        label: "Teksten (EN)",
        description: "English pages, buttons and menus.",
        files: contentFilesFor(LOCALES[1]),
      },
    ],
  };
}

const prodConfig = buildConfig({ name: "git-gateway", branch: "main" });
const localConfig = buildConfig({
  name: "proxy",
  proxy_url: "http://localhost:8081/api/v1",
  branch: "main",
});

const adminDir = path.join(process.cwd(), "public/admin");
const header = "# Auto-generated — run: node scripts/generate-cms-config.mjs\n";

fs.writeFileSync(
  path.join(adminDir, "config.yml"),
  header + yaml.dump(prodConfig, { lineWidth: 120, noRefs: true })
);
fs.writeFileSync(
  path.join(adminDir, "config.local.yml"),
  header + yaml.dump(localConfig, { lineWidth: 120, noRefs: true })
);

console.log("Generated public/admin/config.yml and config.local.yml");
