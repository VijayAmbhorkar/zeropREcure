import { useEffect } from "react";
import { useLocation } from "react-router-dom";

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

export default function PageMeta({
  title,
  description,
  robots = "index,follow",
}) {
  const { pathname } = useLocation();

  useEffect(() => {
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

    const canonicalUrl = `${window.location.origin}${pathname}`;
    upsertLink("canonical", canonicalUrl);
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: `${window.location.origin}/company-logo.webp`,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: `${window.location.origin}/company-logo.webp`,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: robots,
    });
  }, [title, description, pathname, robots]);

  return null;
}
