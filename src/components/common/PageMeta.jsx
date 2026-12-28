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

export default function PageMeta({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', {
        property: "og:title",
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
    }

    const canonicalUrl = `${window.location.origin}${pathname}`;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [title, description, pathname]);

  return null;
}
