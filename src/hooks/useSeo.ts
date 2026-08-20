import { useEffect } from 'react';

interface SeoOptions {
  title: string;
  description?: string;
  image?: string;
}

/**
 * Lightweight per-page SEO: updates document title and meta tags.
 * Keeps Open Graph / Twitter in sync for shareable pages.
 */
export function useSeo({ title, description, image }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, content: string) => {
      let tag = document.querySelector(`meta[${selector}]`);
      if (!tag) {
        tag = document.createElement('meta');
        const [name, value] = selector.split('=');
        if (name && value) {
          tag.setAttribute(name.replace(/["']/g, ''), value.replace(/["']/g, ''));
        }
        document.head.appendChild(tag);
      }
      tag.setAttribute(attr, content);
    };

    if (description) {
      setMeta('name="description"', 'content', description);
      setMeta('property="og:description"', 'content', description);
      setMeta('name="twitter:description"', 'content', description);
    }

    setMeta('property="og:title"', 'content', title);
    setMeta('name="twitter:title"', 'content', title);

    if (image) {
      setMeta('property="og:image"', 'content', image);
      setMeta('name="twitter:image"', 'content', image);
    }
  }, [title, description, image]);
}
