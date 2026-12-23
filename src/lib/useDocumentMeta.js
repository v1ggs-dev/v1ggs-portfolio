import { useEffect } from 'react';
import { SITE } from './constants';

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    const nextTitle = title ? `${title} — ${SITE.handle}` : SITE.defaultTitle;
    document.title = nextTitle;

    const desc = description || SITE.defaultDescription;
    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="title"]', 'content', nextTitle);
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', nextTitle);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[name="twitter:title"]', 'content', nextTitle);
    setMeta('meta[name="twitter:description"]', 'content', desc);
  }, [title, description]);
}
