/* 题库练习 · 离线缓存（可选 PWA 增强，不依赖 CDN） */
var CACHE_NAME = 'quiz-practice-v16';
var CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './bank-network.js',
  './bank-linux.js',
  './bank-database.js',
  './bank-os.js',
  './bank-algorithms.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).catch(function () { /* 个别资源缺失不阻断安装 */ });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE_NAME ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  var isDocument = request.mode === 'navigate' || /\.(html|js|css|webmanifest)$/i.test(url.pathname);

  if (isDocument) {
    // 页面与脚本优先取最新版本，断网时回退缓存，避免更新后仍看到旧页面
    event.respondWith(
      fetch(request, { cache: 'no-store' }).then(function (response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy).catch(function () {});
          });
        }
        return response;
      }).catch(function () {
        return caches.match(request).then(function (cached) {
          return cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error());
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (!response || response.status !== 200) return response;
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy).catch(function () {});
        });
        return response;
      }).catch(function () {
        return Response.error();
      });
    })
  );
});
