if(!self.define){let e,n={};const s=(s,i)=>(s=new URL(s+".js",i).href,n[s]||new Promise(n=>{if("document"in self){const e=document.createElement("script");e.src=s,e.onload=n,document.head.appendChild(e)}else e=s,importScripts(s),n()}).then(()=>{let e=n[s];if(!e)throw new Error(`Module ${s} didn’t register its module`);return e}));self.define=(i,o)=>{const a=e||("document"in self?document.currentScript.src:"")||location.href;if(n[a])return;let r={};const c=e=>s(e,a),l={module:{uri:a},exports:r,require:c};n[a]=Promise.all(i.map(e=>l[e]||c(e))).then(e=>(o(...e),r))}}define(["./workbox-35ba4540"],function(e){"use strict";self.skipWaiting(),e.clientsClaim(),e.precacheAndRoute([{url:"assets/hero-cjk-hollow-CnoVMoGN.woff2",revision:null},{url:"assets/hls-DOXseLoO.js",revision:null},{url:"assets/index-8oq1hGNE.js",revision:null},{url:"assets/index-COyGhM9C.css",revision:null},{url:"audition.html",revision:"f7a9249b5c7e7b72b7e14e40d7a41a75"},{url:"index.html",revision:"4c5ba45f27d5a34eb0823f000ea017c0"},{url:"ref/index.html",revision:"48504e6513af75d4638d3c1cc0096287"},{url:"apple-touch-icon-v10.png",revision:"4e9197a787709329a74855e868b12eaf"},{url:"favicon-v10-32.png",revision:"3cdd279628a963106db758295d6520b0"},{url:"favicon-v10-48.png",revision:"fd73e90760c883df1c6f55d5256da2bf"},{url:"icon-192x192-v10.png",revision:"7e7fff75b52b6a7a992440819dded1de"},{url:"icon-512x512-v10.png",revision:"30a01785ad48255402b0b153c716b8b0"},{url:"icon-maskable-512-v10.png",revision:"c757e7791dd0e1d27c7986ce85d13614"},{url:"manifest.webmanifest",revision:"c2f57dd6101a83a41153fdb563df86b6"}],{ignoreURLParametersMatching:[/^v$/,/^utm_/,/^fbclid$/]}),e.cleanupOutdatedCaches(),e.registerRoute(({request:e})=>"navigate"===e.mode,new e.NetworkFirst({cacheName:"sfm-pages",networkTimeoutSeconds:3,plugins:[]}),"GET"),e.registerRoute(/\/covers\/[^/]+\.(webp|png|jpe?g)(\?.*)?$/i,new e.CacheFirst({cacheName:"sfm-covers",plugins:[new e.ExpirationPlugin({maxEntries:400,maxAgeSeconds:2592e3})]}),"GET"),e.registerRoute(/\/media\/[^/]+\.(jpe?g|png|webp)(\?.*)?$/i,new e.CacheFirst({cacheName:"sfm-media",plugins:[new e.ExpirationPlugin({maxEntries:30,maxAgeSeconds:2592e3})]}),"GET"),e.registerRoute(/\/logos\/.*\.(webp|png|jpg|svg)$/i,new e.CacheFirst({cacheName:"sfm-logos",plugins:[new e.ExpirationPlugin({maxEntries:1300,maxAgeSeconds:2592e3})]}),"GET"),e.registerRoute(/\.mp4(\?.*)?$/i,new e.CacheFirst({cacheName:"sfm-films",plugins:[new e.ExpirationPlugin({maxEntries:6,maxAgeSeconds:2592e3})]}),"GET"),e.registerRoute(/(radio|logos)\.json$/i,new e.StaleWhileRevalidate({cacheName:"sfm-data",plugins:[new e.ExpirationPlugin({maxEntries:10,maxAgeSeconds:2592e3})]}),"GET")});

/*__SFM_NOREF_PATCH__*/
;(function () {
  var RE = /(^|\.)somafm\.com$/i
  self.addEventListener('fetch', function (event) {
    var req = event.request
    if (req.method !== 'GET' && req.method !== 'HEAD') return
    var host = ''
    try { host = new URL(req.url).hostname } catch (e) { return }
    if (!RE.test(host)) return
    event.respondWith((async function () {
      try {
        return await fetch(new Request(req, { referrerPolicy: 'no-referrer' }))
      } catch (e) {
        try { return await fetch(req) } catch (e2) { return Response.error() }
      }
    })())
  })
})()
