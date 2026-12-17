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
  function abanicoVivo() {
    var escena = document.querySelector(".portada__escena");
    var fan = escena && escena.querySelector(".portada__fan");
    if (!fan || reducido) return;

    var pendiente = false;
    var valor = 0;

    escena.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var r = escena.getBoundingClientRect();
      if (!r.width) return;
      valor = ((e.clientX - r.left) / r.width - 0.5) * 12;   /* ±6° */
      if (pendiente) return;
      pendiente = true;
      rAF(function () {
        pendiente = false;
        fan.style.setProperty("--abre", valor.toFixed(2));
      });
    }, { passive: true });

    escena.addEventListener("pointerleave", function () {
      fan.style.setProperty("--abre", "0");
    });
  }

  /* ---------------------------------------------------------------- 3 */
  function salidaHero() {
    var portada = document.querySelector(".portada");
    if (!portada) return;
    var objeto = portada.querySelector(".portada__objeto");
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
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("visto");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- 5 */
  function arranca() {
    entrada();
    abanicoVivo();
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
        var obj = document.querySelector(".portada__objeto");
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
