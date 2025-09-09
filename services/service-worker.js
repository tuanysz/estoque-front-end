self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      } else {
        return fetch(event.request).then((response) => {
          return caches.open('cache').then((cache) => {
            cache.put(event.request, response.clone());
            return response;
          });
        });
      }
    })
  );
});
