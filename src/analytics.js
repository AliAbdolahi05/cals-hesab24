
export function installAnalytics() {
  const { VITE_PLAUSIBLE_DOMAIN, VITE_GA_ID } = import.meta.env;
  if (VITE_PLAUSIBLE_DOMAIN) {
    const s = document.createElement('script');
    s.defer = true;
    s.setAttribute('data-domain', VITE_PLAUSIBLE_DOMAIN);
    s.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(s);
    window.plausible = window.plausible || function(){ (window.plausible.q = window.plausible.q || []).push(arguments) };
  }
  if (VITE_GA_ID) {
    const s1 = document.createElement('script');
    s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${VITE_GA_ID}`;
    document.head.appendChild(s1);
    const s2 = document.createElement('script');
    s2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments)}
      gtag('js', new Date());
      gtag('config', '${VITE_GA_ID}', { send_page_view: false });
    `;
    document.head.appendChild(s2);
  }
}
export function trackPageview(path) {
  const { VITE_PLAUSIBLE_DOMAIN, VITE_GA_ID } = import.meta.env;
  if (VITE_PLAUSIBLE_DOMAIN && window.plausible) window.plausible('pageview', { u: path });
  if (VITE_GA_ID && window.gtag) window.gtag('event', 'page_view', { page_path: path });
}
export function trackEvent(name, props = {}) {
  const { VITE_PLAUSIBLE_DOMAIN, VITE_GA_ID } = import.meta.env;
  if (VITE_PLAUSIBLE_DOMAIN && window.plausible) window.plausible(name, { props });
  if (VITE_GA_ID && window.gtag) window.gtag('event', name, props);
}
