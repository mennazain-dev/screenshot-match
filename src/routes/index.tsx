import { createFileRoute } from "@tanstack/react-router";
import { CatalogView } from "@/views/catalog-view";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SLimming Pharmacy | العناية اليومية" },
    { name: "description", content: "اكتشف منتجات العناية اليومية والتغذية المتوازنة في متجر SLimming Pharmacy التجريبي." },
    { property: "og:title", content: "SLimming Pharmacy | Everyday wellness" },
    { property: "og:description", content: "Explore a sample collection of balanced nutrition and daily care essentials." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CatalogView,
});
