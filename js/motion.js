/* =====================================================================
   NIXA · MOTOR DE MOVIMIENTO v1
   ---------------------------------------------------------------------
   Cero librerías. Solo lo que el navegador ya trae: CSS transitions para
   lo que dispara un cambio de clase, Web Animations para nada, rAF para
   lo que va atado al scroll, IntersectionObserver para el revelado.

   Todo es una mejora: sin este archivo el sitio se ve completo y quieto.
   Con prefers-reduced-motion el archivo no esconde nada y no anima nada.

   Lo que hace, en orden:
     1. entrada del hero  · la portada recibe .nx-listo y el abanico .abierto
     2. abanico vivo      · el puntero abre el abanico ±6° (variable --abre)
     3. salida del hero   · atada al scroll, escribe transform y opacity
     4. revelado          · .nx-rev → .visto cuando entra en pantalla
   ===================================================================== */
(function () {
  "use strict";

  /* La altura de la cabecera la mide este bloque y la escribe en --alto-cab.
     Asi el hero y la cabecera no pueden desincronizarse: hay un solo numero y
     sale de la cabecera de verdad, no de una constante escrita a mano. */
  function mideCabecera() {
    var a = document.querySelector(".aviso");
    var t = document.querySelector(".top");
    if (!a || !t) return;
    var h = Math.round(a.getBoundingClientRect().height + t.getBoundingClientRect().height);
    if (h > 40) document.documentElement.style.setProperty("--alto-cab", h + "px");
  }
  mideCabecera();
  window.addEventListener("resize", mideCabecera);
  window.addEventListener("load", mideCabecera);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(mideCabecera);


  var raiz = document.documentElement;
  var consulta = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reducido = !!(consulta && consulta.matches);
  var rAF = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* ---------------------------------------------------------------- 1 */
  function entrada() {
    var portada = document.querySelector(".portada");
    if (!portada) return;
    var fan = portada.querySelector(".portada__fan");

    if (reducido) {
      portada.classList.add("nx-listo");
      if (fan) fan.classList.add("abierto");
      return;
    }
    /* dos frames: el navegador tiene que haber pintado el estado cerrado
       antes de que llegue el abierto, o no hay transición que ver */
    rAF(function () {
      rAF(function () {
        portada.classList.add("nx-listo");
        if (fan) {
          fan.classList.add("abierto");
          /* el escalonado es de la entrada; después, el puntero responde al instante */
          setTimeout(function () { fan.style.setProperty("--stg", "0ms"); }, 1500);
        }
      });
    });
  }

  /* ---------------------------------------------------------------- 2 */
  /* Los anillos son sistema: responden al scroll, al puntero y al filtro.
     Una sola propiedad por capa: el scroll mueve --an-s, el filtro mueve
     --an-o, el puntero mueve el img. */
  function anillos() {
    var portada = document.querySelector(".portada");
    if (!portada) return;
    var an = portada.querySelector(".portada__anillos");
    var foto = portada.querySelector(".portada__foto");
    if (!an || !foto || reducido) return;

    var pendiente = false;
    function pinta() {
      pendiente = false;
      var r = portada.getBoundingClientRect();
      var k = Math.min(1, Math.max(0, -r.top / (r.height || 1)));
      an.style.setProperty("--an-s", (1 + k * 0.09).toFixed(3));
    }
    function pide() { if (pendiente) return; pendiente = true; rAF(pinta); }
    addEventListener("scroll", pide, { passive: true });
    addEventListener("resize", pide, { passive: true });
    pinta();

    foto.addEventListener("pointerenter", function () { an.style.setProperty("--an-o", "1"); });
    foto.addEventListener("pointerleave", function () { an.style.setProperty("--an-o", ".85"); });
  }

  /* Los filtros filtran de verdad: el hero cambia de estado y el abanico
     de abajo apaga las brochas que no son. El reparto sale de la ficha de
     cada brocha en los datos del sitio, no de una lista inventada. */
  function filtros() {
    var portada = document.querySelector(".portada");
    /* Los chips ya no viven en la portada: estan en la seccion del abanico,
       pegados a las diez brochas que filtran. Se buscan en el documento. */
    var fila = document.getElementById("filtrosForma");
    if (!fila) return;
    var chips = [].slice.call(fila.querySelectorAll(".chip"));
    if (!chips.length) return;
    var cuenta = document.getElementById("cuentaForma");
    var fan = document.getElementById("abaFan");
    /* El reparto sale de BROCHAS (js/tienda.js), que publica cada brocha con su
       forma. Asi, el dia que entre una brocha nueva, el chip no miente. */
    function grupos() {
      var B = window.NX_BROCHAS || [];
      var g = {};
      for (var i = 0; i < B.length; i++) {
        var f = B[i].forma;
        if (!f) continue;
        (g[f] || (g[f] = [])).push(i);
      }
      return g;
    }

    chips.forEach(function (ch) {
      ch.addEventListener("click", function () {
        var f = ch.dataset.forma || "todas";
        var GRUPOS = grupos();
        chips.forEach(function (o) { o.setAttribute("aria-pressed", o === ch ? "true" : "false"); });
        /* La fila se desliza hasta el chip elegido: si el dedo elige uno que
           quedo cortado por el borde, el filtro se aplicaba fuera de la vista. */
        if (fila && fila.scrollWidth > fila.clientWidth + 1) {
          var fr = fila.getBoundingClientRect(), cr = ch.getBoundingClientRect();
          if (cr.right > fr.right) fila.scrollLeft += cr.right - fr.right + 12;
          else if (cr.left < fr.left) fila.scrollLeft -= fr.left - cr.left + 12;
        }
        if (portada) portada.dataset.forma = f;
        var aba = document.getElementById("abanico");
        if (aba) aba.dataset.forma = f;
        if (cuenta) {
          cuenta.textContent = (f === "todas" || !GRUPOS[f])
            ? "4 grandes · 6 pequeñas"
            : GRUPOS[f].length + (GRUPOS[f].length === 1 ? " brocha" : " brochas") + " · de diez";
        }
        if (fan) {
          var g = (f === "todas" || !GRUPOS[f]) ? null : GRUPOS[f];
          [].slice.call(fan.children).forEach(function (b, i) {
            var on = !g || g.indexOf(i) > -1;
            b.classList.toggle("apagada", !on);
            b.setAttribute("aria-hidden", on ? "false" : "true");
            b.tabIndex = on ? 0 : -1;
          });
        }
        var an = portada ? portada.querySelector(".portada__anillos") : null;
        if (an) {
          an.style.setProperty("--an-o", f === "todas" ? ".85" : "1");
          an.animate
            ? an.animate([{ transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 480, easing: "cubic-bezier(.16,1,.3,1)" })
            : null;
        }
      });
    });
  }

  /* ---------------------------------------------------------------- 3 */
  function salidaHero() {
    var portada = document.querySelector(".portada");
    if (!portada) return;
    var objeto = portada.querySelector(".portada__foto");
    var texto = portada.querySelector(".portada__txt");
    if (!objeto || reducido) return;

    var pendiente = false;

    function pinta() {
      pendiente = false;
      var r = portada.getBoundingClientRect();
      var alto = r.height || 1;
      var p = Math.min(1, Math.max(0, -r.top / alto));       /* 0 arriba · 1 fuera */
      objeto.style.transform =
        "translate3d(0," + (-p * 48).toFixed(1) + "px,0) scale(" + (1 - p * 0.05).toFixed(3) + ")";
      objeto.style.opacity = (1 - Math.min(1, p * 1.35)).toFixed(3);
      if (texto) texto.style.transform = "translate3d(0," + (p * 24).toFixed(1) + "px,0)";
    }
    function pide() {
      if (pendiente) return;
      pendiente = true;
      rAF(pinta);
    }
    addEventListener("scroll", pide, { passive: true });
    addEventListener("resize", pide, { passive: true });
    pinta();
  }

  /* ---------------------------------------------------------------- 4 */
  function revela(raizDoc) {
    var els = [].slice.call((raizDoc || document).querySelectorAll(".nx-rev:not(.visto)"));
    if (!els.length) return;
    if (reducido || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visto"); });
      return;
    }
    /* solo se esconde lo que aún no se ve; lo que ya está en pantalla no se toca */
    els = els.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > innerHeight - 40) { el.classList.add("nx-pre"); return true; }
      el.classList.add("visto");
      return false;
    });
    /* red de seguridad: pase lo que pase, a los 3 s todo está visible */
    setTimeout(function () {
      [].slice.call(document.querySelectorAll(".nx-rev.nx-pre")).forEach(function (el) {
        el.classList.remove("nx-pre"); el.classList.add("visto");
      });
    }, 3000);
    if (!els.length) return;
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove("nx-pre");
        e.target.classList.add("visto");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- 5 */
  function arranca() {
    entrada();
    anillos();
    filtros();
    salidaHero();
    revela();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arranca);
  } else {
    arranca();
  }

  /* si el usuario cambia la preferencia en caliente, se apaga sin recargar */
  if (consulta && consulta.addEventListener) {
    consulta.addEventListener("change", function (e) {
      reducido = e.matches;
      if (reducido) {
        raiz.classList.remove("nx-js");
        var fan = document.querySelector(".portada__fan");
        if (fan) { fan.classList.add("abierto"); fan.style.setProperty("--abre", "0"); }
        var obj = document.querySelector(".portada__foto");
        if (obj) { obj.style.transform = ""; obj.style.opacity = ""; }
        var txt = document.querySelector(".portada__txt");
        if (txt) txt.style.transform = "";
      } else {
        raiz.classList.add("nx-js");
        arranca();
      }
    });
  }
})();
