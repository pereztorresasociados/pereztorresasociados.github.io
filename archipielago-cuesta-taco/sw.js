// Necesario para que el móvil ofrezca instalar la app. No guarda nada: siempre va a la red.
// Sin conexión, en lugar del error del navegador muestra un aviso.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response(
      '<!doctype html><html lang="es"><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>Sin conexión</title>' +
      '<body style="margin:0;font-family:system-ui,sans-serif;background:#141414;color:#fff;text-align:center;padding:60px 24px">' +
      '<h1 style="color:#FDD300;font-size:24px">Sin conexión</h1>' +
      '<p style="font-size:17px;line-height:1.4">Archipiélago Cuesta-Taco necesita internet para enviar documentos.<br>Vuelve a abrirla cuando tengas conexión.</p>' +
      '</body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
