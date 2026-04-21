import { useEffect } from "react";

interface MetaOptions {
  title?: string;
  description?: string;
  image?: string;
}

export function useDocumentMeta(options: MetaOptions) {
  useEffect(() => {
    if (options.title) {
      document.title = options.title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", options.title);
      
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", options.title);
    }

    if (options.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute("content", options.description);
      
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", options.description);
      
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute("content", options.description);
    }
  }, [options.title, options.description, options.image]);
}
