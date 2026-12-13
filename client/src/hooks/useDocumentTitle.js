import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} — Balangir District Wushu Association`
      : 'Balangir District Wushu Association';
  }, [title]);
}
