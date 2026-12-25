// Google Analytics 4 (GA4): Replace G-XXXXXXXXXX with your real Measurement ID
window.GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () {
  window.dataLayer.push(arguments);
};
window.loadGA4 = function () {
  var id = window.GA_MEASUREMENT_ID;
  if (
    typeof id !== 'string' ||
    id === 'G-XXXXXXXXXX' ||
    !/^G-[A-Z0-9]{6,16}$/.test(id) ||
    window.__ga4Loaded
  ) {
    return;
  }
  window.__ga4Loaded = true;
  window['ga-disable-' + id] = false;
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(script);
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
};
