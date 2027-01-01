import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BRAND_INFO, CONTACT_INFO, ROUTES } from "../../data/siteConfig";

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => {
      if (key !== "content") element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }
  if (attributes.content) {
    element.setAttribute("content", attributes.content);
  }
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertStructuredData(graph) {
  const selector = 'script[type="application/ld+json"][data-precure-dynamic="true"]';
  let script = document.head.querySelector(selector);
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-precure-dynamic", "true");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

export default function PageMeta({
  title,
  description,
  canonicalPath,
  robots = "index,follow",
  structuredData = [],
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const baseOrigin =
      BRAND_INFO.siteUrl && BRAND_INFO.siteUrl.startsWith("http")
        ? BRAND_INFO.siteUrl.replace(/\/+$/, "")
        : window.location.origin;

    const targetPath = canonicalPath || pathname || ROUTES.HOME;
    const canonicalUrl = `${baseOrigin}${targetPath}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', {
        property: "og:title",
        content: title,
      });
      upsertMeta('meta[name="twitter:title"]', {
        name: "twitter:title",
        content: title,
      });
    }

    if (description) {
      upsertMeta('meta[name="description"]', {
        name: "description",
        content: description,
      });
      upsertMeta('meta[property="og:description"]', {
        property: "og:description",
        content: description,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: "twitter:description",
        content: description,
      });
    }

    upsertLink("canonical", canonicalUrl);
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: `${BRAND_INFO.shortName} — Surat, Gujarat`,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: `${baseOrigin}/company-logo.webp`,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: `${baseOrigin}/company-logo.webp`,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: robots,
    });

    const graph = [
      {
        "@type": "Organization",
        "@id": `${baseOrigin}/#organization`,
        name: BRAND_INFO.legalName,
        legalName: BRAND_INFO.legalName,
        alternateName: BRAND_INFO.shortName,
        url: `${baseOrigin}/`,
        logo: `${baseOrigin}/company-logo.webp`,
        telephone: `+91${CONTACT_INFO.phone}`,
        email: CONTACT_INFO.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: BRAND_INFO.region,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseOrigin}/#website`,
        url: `${baseOrigin}/`,
        name: `${BRAND_INFO.shortName} — Surat, Gujarat`,
        publisher: { "@id": `${baseOrigin}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title || document.title,
        description: description || "",
        isPartOf: { "@id": `${baseOrigin}/#website` },
        about: { "@id": `${baseOrigin}/#organization` },
      },
      ...structuredData,
    ];

    upsertStructuredData(graph);
  }, [title, description, canonicalPath, pathname, robots, structuredData]);

  return null;
}
