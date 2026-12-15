// Meta Pixel for the Samantha Joe Fitness ad account.
// PageView: every page (fbevents.js also sends one on in-site navigation).
// Lead: the GoHighLevel form posts its success message to this page, so the Lead is sent from here and the ad click is credited.
//       Keep the Facebook Pixel ID in the GHL form settings EMPTY, or leads count twice.
// Contact: tap on a phone number.
// Only runs on the live domain, so local previews never send events.
export const META_PIXEL_ID = '3397112167137860'

const code = `
(function () {
  if (!/(^|\\.)samanthajoefitness\\.com$/i.test(location.hostname) || window.__sjfMeta) return;
  window.__sjfMeta = true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${META_PIXEL_ID}');
  fbq('track', 'PageView');
  var lastLead = 0;
  window.addEventListener('message', function (e) {
    if (!/^https:\\/\\/([a-z0-9-]+\\.)*(leadconnectorhq|msgsndr|gohighlevel)\\.com$/i.test(e.origin || '')) return;
    if (!Array.isArray(e.data)) return;
    var p = e.data[2];
    if (typeof p !== 'string' || p.indexOf('email') === -1 || p.indexOf('customer_id') === -1) return;
    if (p.indexOf('full_name') === -1 && p.indexOf('first_name') === -1) return;
    var now = Date.now();
    if (now - lastLead < 5000) return;
    lastLead = now;
    fbq('track', 'Lead');
  });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (a) fbq('track', 'Contact');
  }, true);
})();
`

export function MetaPixel() {
  return <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: code }} />
}
