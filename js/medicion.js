/* NIXA · medición
   Un archivo, sin dependencias. Mide en Google Analytics 4 y, cuando haya
   pixel, también en Meta. Todo va envuelto: si algo falla, la tienda sigue
   igual. Se carga antes que tienda.js porque al volver de Mercado Pago hay
   que leer la bolsa y el folio antes de que la tienda los borre. */
(function () {
  "use strict";

  var GA4 = "G-LXRTSEBKKF";   // propiedad nixa.mx (cuenta NIXA)
  var PIXEL = "";             // se llena el día que exista el pixel de Meta

  /* ---------- arranque de Google ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA4, { currency: "MXN", send_page_view: true });

  try {
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4;
    document.head.appendChild(g);
  } catch (e) {}

  /* ---------- arranque de Meta (solo si hay pixel) ---------- */
  if (PIXEL) {
    try {
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
        n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", PIXEL);
      window.fbq("track", "PageView");
    } catch (e) {}
  }

  function ga(nombre, datos) {
    try { gtag("event", nombre, datos || {}); } catch (e) {}
  }
  function meta(nombre, datos) {
    try { if (PIXEL && window.fbq) window.fbq("track", nombre, datos || {}); } catch (e) {}
  }
  function leer(k, d) {
    try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; }
  }
  function escribir(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  /* ---------- piezas ---------- */
  function pieza(sku, cantidad) {
    var p = null;
    try {
      if (typeof PROD !== "undefined" && PROD && PROD.length) {
        p = PROD.filter(function (x) { return x.sku === sku; })[0] || null;
      }
    } catch (e) {}
    var q = cantidad || 1;
    if (p) return { item_id: sku, item_name: p.nombre, price: Number(p.precio) || 0, quantity: q };
    return { item_id: sku, item_name: sku, price: 0, quantity: q };
  }
  function lineas(bolsa) {
    var out = [];
    try {
      Object.keys(bolsa || {}).forEach(function (sku) { out.push(pieza(sku, bolsa[sku])); });
    } catch (e) {}
    return out;
  }
  function total(items) {
    return items.reduce(function (a, i) { return a + i.price * i.quantity; }, 0);
  }

  /* ---------- la compra, capturada antes de que la tienda borre la bolsa ---------- */
  var vuelta = null;
  try {
    var q = new URLSearchParams(location.search);
    if (q.get("pago") === "exito") {
      vuelta = {
        pendiente: leer("nixa.pendiente", null),
        bolsa: leer("nixa.bolsa", {})
      };
    }
  } catch (e) {}

  function cerrarCompra() {
    if (!vuelta) return;
    var id = (vuelta.pendiente && vuelta.pendiente.id) || null;
    if (!id) return;
    var enviados = leer("nixa.medicion.pedidos", []);
    if (enviados.indexOf(id) >= 0) return;          // ya se contó: recargar no duplica

    var items = lineas(vuelta.bolsa);
    var valor = (vuelta.pendiente && Number(vuelta.pendiente.total)) || total(items);
    var datos = {
      transaction_id: String(id),
      value: valor,
      currency: "MXN",
      items: items
    };
    ga("purchase", datos);
    meta("Purchase", { value: valor, currency: "MXN", content_ids: items.map(function (i) { return i.item_id; }) });
    enviados.push(id);
    escribir("nixa.medicion.pedidos", enviados.slice(-20));
  }

  /* ---------- llegada a la sección de tienda ----------
     Un solo evento por visita, cuando la vitrina ya se ve de verdad: al menos
     35 % de la ventana o la mitad de la sección, lo que sea menor. Así también
     funciona con secciones más altas que la pantalla. */
  function verTienda() {
    try {
      var s = document.getElementById("tienda");
      if (!s || !("IntersectionObserver" in window)) return;
      var visto = false;
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (visto) return;
          var visible = e.intersectionRect ? e.intersectionRect.height : 0;
          var ventana = window.innerHeight || 800;
          var seccion = e.boundingClientRect ? e.boundingClientRect.height : 0;
          var minimo = Math.min(ventana * 0.35, seccion * 0.5);
          if (e.isIntersecting && visible >= minimo) {
            visto = true;
            ga("ver_tienda", { seccion: "tienda" });
            io.disconnect();
          }
        });
      }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
      io.observe(s);
    } catch (e) {}
  }

  /* ---------- lo que pasa mientras se navega ---------- */
  function escuchar() {
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;

      var agregar = t.closest("button[data-sku]");
      if (agregar) {
        var sku = agregar.getAttribute("data-sku");
        if (sku) {
          var p = pieza(sku, 1);
          ga("add_to_cart", { currency: "MXN", value: p.price, items: [p] });
          meta("AddToCart", { value: p.price, currency: "MXN", content_ids: [sku] });
        }
        return;
      }

      var ficha = t.closest("[data-ficha]");
      if (ficha) {
        var s2 = ficha.getAttribute("data-ficha");
        if (s2) {
          var p2 = pieza(s2, 1);
          ga("view_item", { currency: "MXN", value: p2.price, items: [p2] });
          meta("ViewContent", { value: p2.price, currency: "MXN", content_ids: [s2] });
        }
        return;
      }

      if (t.closest("#pagar")) {
        var it = lineas(leer("nixa.bolsa", {}));
        var v = total(it);
        ga("begin_checkout", { currency: "MXN", value: v, items: it });
        meta("InitiateCheckout", { value: v, currency: "MXN", content_ids: it.map(function (i) { return i.item_id; }) });
        return;
      }

      /* El botón de WhatsApp no siempre es un enlace: el del kit abre la
         ventana con JavaScript y su href es "#". Por eso, si no es enlace a
         wa.me, cuenta cualquier botón o enlace que diga WhatsApp. */
      var wa = t.closest('a[href*="wa.me"]');
      if (!wa) {
        var cta = t.closest("a,button");
        if (cta && /whatsapp/i.test(cta.textContent || "")) wa = cta;
      }
      if (wa) {
        ga("contact", { method: "whatsapp" });
        meta("Contact", {});
      }
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      escuchar();
      cerrarCompra();
      verTienda();
    });
  } else {
    escuchar();
    cerrarCompra();
    verTienda();
  }
})();
