/*
 * PostHog web analytics, privacy-first (LGPD):
 * - cookieless_mode 'always': no cookies, no localStorage; PostHog hashes identity server-side.
 * - respect_dnt: browsers with Do Not Track send nothing.
 * - no session recording, no autocapture of clicks/inputs; only pageviews, page leaves and web vitals.
 * - query string and #hash are stripped from URLs before sending (no tokens or form data leave the page).
 * The project token is public by design (PostHog docs: safe in client code).
 */
(function () {
  var TOKEN = 'phc_x7iR8qYwRnKkdgcEY87cMLDHiBJbBpRJxVADVprwS5oH';
  var SITE = 'market-pulse';
  if (typeof window === 'undefined' || window.posthog && window.posthog.__loaded) return;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify reset set_config opt_in_capturing opt_out_capturing has_opted_out_capturing get_distinct_id".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  function clean(u) {
    if (typeof u !== 'string' || u.indexOf('http') !== 0) return u;
    try { var x = new URL(u); return x.origin + x.pathname; } catch (err) { return u; }
  }
  window.posthog.init(TOKEN, {
    api_host: 'https://us.i.posthog.com',
    defaults: '2025-05-24',
    cookieless_mode: 'always',
    respect_dnt: true,
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    before_send: function (ev) {
      var p = ev && ev.properties;
      if (p) {
        p.$current_url = clean(p.$current_url);
        p.$referrer = clean(p.$referrer);
        p.$initial_referrer = clean(p.$initial_referrer);
      }
      return ev;
    }
  });
  window.posthog.register({ site: SITE });
})();
