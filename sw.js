const CDN = 'https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@3.2.10/dist/';
importScripts(CDN + 'uv.bundle.js');
self.__uv$config = {
  prefix: '/service/',
  bare: 'https://bare-server.lucaoakari.workers.dev/',
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: CDN + 'uv.handler.js',
  client: CDN + 'uv.client.js',
  bundle: CDN + 'uv.bundle.js',
  config: '/sw.js',
  sw: CDN + 'uv.sw.js'
};
importScripts(self.__uv$config.sw);
const uv = new UVServiceWorker();
self.addEventListener('fetch', e => e.respondWith(uv.route(e) ? uv.fetch(e) : fetch(e.request)));