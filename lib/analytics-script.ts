import { GA_MEASUREMENT_ID } from "@/lib/site";

/**
 * Google tag (GA4) for every visitor, inlined at the end of <body>.
 * - Skipped when the browser sends Global Privacy Control, as the privacy
 *   policy promises.
 * - gtag.js is fetched only after the window load event, so it never competes
 *   with the page's own resources or blocks the main thread during load.
 */
export const ANALYTICS_SCRIPT = `(function(){
if(navigator.globalPrivacyControl)return;
var id=${JSON.stringify(GA_MEASUREMENT_ID)};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('js',new Date());
gtag('config',id,{anonymize_ip:true});
function load(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);}
if(document.readyState==='complete')setTimeout(load,0);else addEventListener('load',function(){setTimeout(load,0);});
})();`;
