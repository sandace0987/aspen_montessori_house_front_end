import { Plugin } from "vite";
import fs from "fs";
import path from "path";

interface SeoRoute {
  path: string;
  title: string;
  description: string;
  /** Raw HTML injected inside #root for crawler visibility */
  criticalHtml?: string;
  /** Extra JSON-LD blocks (already serialised) added to <head> */
  jsonLd?: string[];
  noindex?: boolean;
}

/**
 * Vite plugin that generates per-route HTML files at build time.
 * Each route gets its own index.html with unique <title>, meta description,
 * Open Graph tags, AND critical above-the-fold HTML inside #root so crawlers
 * see real content before JavaScript hydrates the page.
 */
export function seoPages(routes: SeoRoute[]): Plugin {
  return {
    name: "vite-plugin-seo-pages",
    apply: "build",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const templatePath = path.join(distDir, "index.html");

      if (!fs.existsSync(templatePath)) return;
      const template = fs.readFileSync(templatePath, "utf-8");

      for (const route of routes) {
        // Build the HTML with replaced meta tags
        let html = template
          // Title
          .replace(
            /<title>[^<]*<\/title>/,
            `<title>${route.title}</title>`
          )
          // Meta description
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"/s,
            `<meta name="description" content="${route.description}"`
          )
          // OG title
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"/s,
            `<meta property="og:title" content="${route.title}"`
          )
          // OG description
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"/s,
            `<meta property="og:description" content="${route.description}"`
          )
          // OG URL
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"/s,
            `<meta property="og:url" content="https://aspenmontessori.in${route.path}"`
          )
          // Twitter title
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"/s,
            `<meta name="twitter:title" content="${route.title}"`
          )
          // Twitter description
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"/s,
            `<meta name="twitter:description" content="${route.description}"`
          )
          // Canonical
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"/s,
            `<link rel="canonical" href="https://aspenmontessori.in${route.path}"`
          );

        // Inject critical HTML at the start of #root for crawler visibility.
        // index.html's #root holds an inline script that empties #root as soon
        // as the browser parses it, so visitors never see this copy flash;
        // crawlers that don't run JavaScript read it. (The old code looked for
        // an empty '<div id="root"></div>', which never matched, so no page
        // shipped any text.)
        if (route.criticalHtml) {
          const before = html;
          html = html.replace(
            /<div id="root">/,
            `<div id="root"><div data-prerender>${route.criticalHtml}</div>`
          );
          if (html === before) {
            throw new Error(`[seo-pages] #root not found while writing ${route.path}`);
          }
        }

        // Page-specific structured data (FAQ, breadcrumbs)
        if (route.noindex) {
          html = html.replace("</head>", `  <meta name="robots" content="noindex, follow" />\n  </head>`);
        }
        if (route.jsonLd?.length) {
          const blocks = route.jsonLd
            .map((j) => `<script type="application/ld+json">${j}</script>`)
            .join("\n    ");
          html = html.replace("</head>", `    ${blocks}\n  </head>`);
        }

        // Write the file
        if (route.path === "/") {
          // Overwrite root index.html with critical content
          fs.writeFileSync(templatePath, html);
        } else {
          const routeDir = path.join(distDir, route.path.slice(1));
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, "index.html"), html);
        }
      }
    },
  };
}
