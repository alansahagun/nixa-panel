/* =========================================================
   NIXA BEAUTY · tienda v7 · "El abanico"
   1) config  2) datos  3) utilidades  4) marca  5) abanico
   6) vitrina 7) ficha  8) bolsa y caja  9) ayudante
   10) movimiento  11) arranque
   ========================================================= */
(() => {
'use strict';

/* ---------- 1. CONFIG ---------- */
const SB_URL = "https://jjtlkneoxmgcyrifckdf.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqdGxrbmVveG1nY3lyaWZja2RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgzNjQ0ODcsImV4cCI6MjEwMzk0MDQ4N30.Ty2qZduVwcIfWuVAzb-judCXVIIpyBq2_D3bE2GsY7g";

// WhatsApp de NIXA, confirmado por Alan el 2026-12-16. Es soporte y también la vía para cerrar la compra mientras el pago en línea no esté abierto.
const WA = "523311170857";

// se sobreescriben con la tabla config del panel
let ENVIO = {gratis_desde:599, gdl:69, nacional:129};

const IMG = `${SB_URL}/storage/v1/object/public/panel/img`;
const OBJ = `${IMG}/obj`;

/* ---------- 2. DATOS ---------- */
const PIEZAS = {
  KIT1:{                      placa:"arena", ancho:"60%", giro:0,   dy:"-20%", grande:true, foto:"/img/kit-producto.png"},
  SIS1:{                      placa:"rosa",  ancho:"62%", giro:0,   dy:"-6%",  foto:"/img/kit-producto.png"},
  /* Estas cuatro fichas NO tienen foto propia: las imágenes que traían eran de
     catálogo del proveedor, no del producto de NIXA. Mientras no haya sesión de
     fotos, la ficha enseña el nombre y el precio y nada más. No se rellena con
     una imagen ajena. Ver la lista de fotos pendientes en el reporte. */
  ESP4:{                      placa:"hueso", ancho:"44%", giro:16,  dy:"-8%"},
  LAV1:{                      placa:"cafe",  ancho:"19%", giro:-12, dy:"-10%"},
  RIZ1:{                      placa:"noche", ancho:"62%", giro:6,   dy:"-8%"},
  GSA1:{                      placa:"hueso", ancho:"74%", giro:0,   dy:"0%"}
};
const ORDEN = ["KIT1","GSA1","SIS1","ESP4","LAV1","RIZ1"];
const NUM   = {KIT1:"01",GSA1:"02",SIS1:"03",ESP4:"04",LAV1:"05",RIZ1:"06"};

const COPY = {
  KIT1:{sello:"Empieza por aquí",
    desc:"Diez brochas, del polvo a las cejas, en un estuche rígido con dos esponjas de maquillaje y el mapa del rostro. Es la rutina completa: la piel primero, la mirada después, y ninguna brocha que se quede en el cajón.",
    incluye:["Diez brochas, del 01 al 10","Estuche rígido con cierre","Dos esponjas de maquillaje","El mapa del rostro impreso"],
    cuidado:"Agua tibia y jabón neutro, una vez a la semana. Se secan acostadas, con la cabeza fuera de la mesa, y quedan como el primer día."},
  SIS1:{sello:"Todo junto",
    desc:"La rutina completa: el kit de diez brochas, las esponjas de maquillaje, el tapete para lavarlas y el rizador. Es lo que regalamos nosotros cuando queremos quedar bien. {AHORRO}",
    incluye:["Kit N°1: diez brochas, estuche y dos esponjas","Esponjas de maquillaje, pack de 4","Tapete lavador de brochas","Rizador de pestañas"],
    cuidado:"Cada pieza trae su cuidado escrito. En resumen: agua tibia, jabón neutro y paciencia."},
  ESP4:{sello:"",
    desc:"Cuatro esponjas de maquillaje que se usan húmedas: crecen con el agua, no se beben la base y la dejan pareja, sin marcas ni rayas. Nosotros las cambiamos cada tres meses; por eso van de a cuatro, para que te duren el año.",
    incluye:["Cuatro esponjas de maquillaje","Se usan húmedas; crecen con el agua","Punta fina para ojeras y nariz; base plana para mejillas"],
    cuidado:"Se lavan con jabón neutro después de cada uso y se cambian cada tres meses. Por eso van de a cuatro."},
  LAV1:{sello:"",
    desc:"Tapete lavador de brochas, de silicón, que se pega al lavabo con ventosas. Es con el que lavamos las nuestras: agua tibia, jabón neutro, dos pasadas por los relieves, y la fibra suelta el rubor y la base sin maltratarse.",
    incluye:["Tapete de silicón con relieves de tres texturas","Ventosas que lo fijan al lavabo"],
    cuidado:"Se enjuaga y se deja secar. No se deforma ni guarda olor."},
  RIZ1:{sello:"Para conocernos",
    desc:"Rizador de pestañas de acero con almohadilla suave, y trae repuestos. Abre la mirada sin pellizcar. Si quieres algo chico para conocernos, es este.",
    incluye:["Rizador de pestañas de acero","Almohadilla suave","Repuestos de almohadilla"],
    cuidado:"La almohadilla se cambia cuando se marca. Los repuestos vienen en la caja."}
};
const PROMESA = "Si en sus primeros noventa días algo falla, nos escribes con una foto y te mandamos el reemplazo. Sin ticket, sin formulario.";

const ZONA = {"01":"rostro","02":"rostro","03":"mejillas","04":"parpado","05":"pomulo","06":"parpado","07":"cuenca","08":"ojeras","09":"pestanas","10":"cejas"};
const BROCHAS = [
  {forma:"redondeada",n:"01",nom:"Polvo",         zona:"Rostro",   desc:"La grande y esponjosa. Sella el maquillaje con un velo de polvo, sin apelmazar ni apagar la piel.", tip:"sacude el exceso en el dorso de la mano antes de tocar la cara."},
  {forma:"plana",n:"02",nom:"Base",          zona:"Rostro",   desc:"Plana y densa. Reparte la base en círculos hasta que no se vea dónde empieza ni dónde termina.", tip:"empieza por el centro de la cara y estira hacia afuera."},
  {forma:"redondeada",n:"03",nom:"Rubor",         zona:"Mejillas", desc:"Redonda y suave. Toma poco producto y lo lleva de la mejilla hacia la sien, en diagonal.", tip:"sonríe para encontrar la manzana de la mejilla y suelta ahí."},
  {forma:"redondeada",n:"04",nom:"Difuminar",     zona:"Párpado",  desc:"Pequeña y mullida. Borra los bordes de la sombra para que todo se lea como un solo tono.", tip:"muévela en ochos, sin producto nuevo, solo para fundir."},
  {forma:"inclinada",n:"05",nom:"Contorno",      zona:"Pómulo",   desc:"Angulada. Marca el hueco debajo del pómulo y difumina hacia arriba, nunca hacia la boca.", tip:"si se ve la línea, te faltó difuminar, no te sobró producto."},
  {forma:"plana",n:"06",nom:"Sombra",        zona:"Párpado",  desc:"La pala. Deposita el color en el párpado móvil con presión ligera y sin arrastrar.", tip:"toca y levanta; arrastrar es lo que borra el color."},
  {forma:"estrecha",n:"07",nom:"Cuenca",        zona:"Ojo",      desc:"Lápiz cónico. Define la cuenca del ojo con un tono más oscuro y le da profundidad a la mirada.", tip:"mira al frente en el espejo para ver dónde cae tu pliegue real."},
  {forma:"plana",n:"08",nom:"Corrector",     zona:"Ojeras",   desc:"Chica y plana. Coloca el corrector en ojeras, aletas de la nariz y comisuras, y lo asienta.", tip:"menos producto y más golpecitos: la ojera se marca por exceso."},
  {forma:"inclinada",n:"09",nom:"Delinear",      zona:"Pestañas", desc:"Fina y angulada. Delinea pegado a la línea de las pestañas, con sombra o con gel.", tip:"apoya el meñique en la mejilla para que no te tiemble el pulso."},
  {forma:"estrecha",n:"10",nom:"Cejas y pestañas",corto:"Cejas",zona:"Cejas",  desc:"El cepillo en espiral. Peina la ceja hacia arriba y separa las pestañas después del rímel.", tip:"péinala antes de rellenar: a veces ya no hace falta rellenar."}
];
window.NX_BROCHAS = BROCHAS;

const FAQ = [
  {c:"Pagos", q:"¿Cómo pago?", r:"Por ahora se cierra por WhatsApp: nos escribes y acordamos el pago contigo. La compra en la página todavía no está abierta."},
  {c:"Pagos", q:"¿Puedo pagar en efectivo al recibir?", r:"En Guadalajara sí, si nos lo pides por WhatsApp antes de cerrar el pedido. Fuera de la ciudad no, porque la paquetería no cobra por nosotros."},
  {c:"Pagos", q:"¿Dan factura?", r:"Sí. Escríbenos con tus datos fiscales el mismo día de la compra y te la mandamos por correo."},
  {c:"Envíos", q:"¿Cuánto tarda en llegar?", r:"En Guadalajara y su zona metropolitana, el mismo día si pides antes de las dos de la tarde. Al resto del país, de dos a cuatro días hábiles por paquetería, con guía para que lo rastrees."},
  {c:"Envíos", q:"¿Cuánto cuesta el envío?", r:"$69 MXN en Guadalajara y $129 MXN al resto del país. El Kit N°1 ya lo lleva incluido. El costo aparece antes de pagar, nunca después."},
  {c:"Envíos", q:"¿Puedo recoger?", r:"Todavía no tenemos local. Entregamos en mano en Guadalajara sin costo si nos queda de paso; eso lo acordamos por WhatsApp."},
  {c:"Garantía", q:"¿Cómo funciona la garantía?", r:"Noventa días desde que te llega. Si una brocha suelta pelo, se afloja o raya, nos mandas una foto por WhatsApp y te enviamos el reemplazo. Sin ticket y sin devolver la vieja."},
  {c:"Garantía", q:"¿Y si no me gusta?", r:"Tienes treinta días para decirnos. Si la pieza está sin usar y en su caja, te devolvemos tu dinero completo. Si ya la usaste y no te convenció, cuéntanos por qué: casi siempre es que te tocaba otra pieza y eso lo arreglamos con un cambio."},
  {c:"Cuidado", q:"¿Cómo lavo las brochas?", r:"Agua tibia y jabón neutro, una vez a la semana. Dos pasadas por el tapete, enjuagas hasta que el agua salga clara y las secas acostadas con la cabeza fuera de la mesa. Así no se deforman ni le entra agua al mango."},
  {c:"Cuidado", q:"¿Cada cuánto se cambian?", r:"Una brocha bien lavada dura años. Las esponjas no: se cambian cada tres meses, por eso van de a cuatro."},
  {c:"Elegir", q:"¿Cuál me conviene si empiezo de cero?", r:"El Kit N°1. Trae las diez que de verdad se usan, con el número y la zona en el mango, y el mapa del rostro. Si quieres algo chico para conocernos, el rizador."},
  {c:"Elegir", q:"¿Son veganas?", r:"Sí. Todas las cerdas son sintéticas. Además de que nadie sale lastimado, la fibra sintética se lleva mejor con productos en crema y suelta menos pelo."}
];

const CINTA = ["Cada brocha sabe su lugar","Garantía de 90 días, sin ticket","Pocas piezas, nada que sobre","Envío el mismo día en la ciudad","Compra por WhatsApp"];

/* ---------- 3. UTILIDADES ---------- */
const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const money = n => "$" + Number(n||0).toLocaleString("es-MX",{maximumFractionDigits:0}) + " MXN";
function esc(s){ return (s ?? "").toString().replace(/[<>&"']/g, c => ({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"}[c])); }
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* La portada v3 trae su propio movimiento (js/motion.js). Cuando está activa,
   aquí se apagan solo las piezas del hero viejo; el resto del sitio sigue igual. */
const HERO_V3 = document.documentElement.classList.contains("nx-hero");
const conRaton = matchMedia("(pointer:fine)").matches;
const palomita = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10.5l4.5 4.5L17 5.5"/></svg>';

const guarda = {
  leer(k,d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  escribir(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

let PROD = [];
let bolsa = guarda.leer("nixa.bolsa", {});
let hist  = guarda.leer("nixa.hist", []);
let sb = null;
try { sb = window.supabase?.createClient(SB_URL, SB_KEY); } catch {}

/* ---------- 4. MARCA ---------- */
/* El sprite de la marca va incrustado en el HTML: sin JS y sin red el wordmark
   se ve. Solo se pide por red si por alguna razon no vino en el documento. */
if (!$("#lockup")){
  Promise.all([`${IMG}/marca-v7.svg`,`${IMG}/brochas-v4.svg`].map(u => fetch(u).then(r => r.ok ? r.text() : "").catch(() => "")))
    .then(ts => { const t = ts.join(""); if (!t) return; const s = $("#sprite"); s.innerHTML = t;
                  s.hidden = false; s.style.cssText = "position:absolute;width:0;height:0;overflow:hidden"; });
}

const cinta = $("#cinta");
if (cinta) cinta.innerHTML = [...CINTA, ...CINTA].map(t =>
  `<span>${esc(t)}<svg viewBox="0 0 885.8 955.7" aria-hidden="true"><use href="#abanico"/></svg></span>`).join("");

/* el mapa del rostro: un dibujo, una zona encendida */
function rostro(zona, clase = "rostro-svg"){
  const on = z => z === zona ? "z on" : "z";
  return `<svg class="${clase}" viewBox="0 0 120 150" aria-hidden="true">
    <ellipse class="${on("rostro")}" cx="60" cy="72" rx="36" ry="46"/>
    <circle class="${on("mejillas")}" cx="38" cy="86" r="10"/><circle class="${on("mejillas")}" cx="82" cy="86" r="10"/>
    <ellipse class="${on("pomulo")}" cx="36" cy="82" rx="12" ry="5" transform="rotate(-28 36 82)"/><ellipse class="${on("pomulo")}" cx="84" cy="82" rx="12" ry="5" transform="rotate(28 84 82)"/>
    <ellipse class="${on("parpado")}" cx="44" cy="61" rx="10" ry="4"/><ellipse class="${on("parpado")}" cx="76" cy="61" rx="10" ry="4"/>
    <path class="${on("cuenca")}" d="M33 58 Q44 50 55 58 Q44 55 33 58Z"/><path class="${on("cuenca")}" d="M65 58 Q76 50 87 58 Q76 55 65 58Z"/>
    <path class="${on("ojeras")}" d="M34 68 Q44 76 54 68 Q44 72 34 68Z"/><path class="${on("ojeras")}" d="M66 68 Q76 76 86 68 Q76 72 66 68Z"/>
    <path class="${on("pestanas")}" d="M34 64 Q44 59 54 64 Q44 62 34 64Z"/><path class="${on("pestanas")}" d="M66 64 Q76 59 86 64 Q76 62 66 64Z"/>
    <path class="${on("cejas")}" d="M31 52 Q44 45 56 51 Q44 49 31 52Z"/><path class="${on("cejas")}" d="M64 51 Q76 45 89 52 Q76 49 64 51Z"/>
    <path class="l" d="M60 26 C82 26 96 46 96 72 C96 96 80 118 60 118 C40 118 24 96 24 72 C24 46 38 26 60 26Z"/>
    <path class="l" d="M46 118 L46 132 M74 118 L74 132 M30 146 Q60 132 90 146"/>
    <path class="l" d="M32 52 Q44 46 55 51 M65 51 Q76 46 88 52"/>
    <path class="l pest" d="M35 64 Q44 58 53 64 M67 64 Q76 58 85 64"/>
    <path class="l" d="M35 64 Q44 70 53 64 M67 64 Q76 70 85 64"/>
    <path class="l" d="M60 66 L58 86 Q60 90 64 88"/>
    <path class="l" d="M50 102 Q60 98 70 102 Q60 108 50 102Z"/>
  </svg>`;
}
const objHTML = (nombre, alt = "", extra = "") =>
  `<figure class="obj" ${extra}><span class="obj__flota"><span class="obj__in"><img class="sombra" src="${OBJ}/${nombre}-sombra.webp" alt=""><img src="${OBJ}/${nombre}.webp" alt="${esc(alt)}" loading="lazy"></span></span></figure>`;

/* Un producto del catálogo que todavía no tiene su presentación (foto, objeto
   y textos en PIEZAS/COPY) se muestra con la marca, NUNCA con la foto de otro
   producto: antes heredaba el objeto del Kit N°1 y un gua sha parecía kit. */
const marcaHTML = () => `<div class="placa__vacia"><svg viewBox="0 0 885.8 955.7" aria-hidden="true"><use href="#abanico"/></svg><span>Foto próximamente</span></div>`;

/* =========================================================
   5. EL ABANICO
   Diez brochas en abanico. La activa se endereza y sube.
   Se maneja con clic, arrastre, flechas y el riel de números.
   Nada de pinear el scroll: la sección mide lo que mide.
   ========================================================= */
const APERTURA = 8.6;     // grados entre brocha y brocha
const MEDIO = 4.5;        // el abanico se queda centrado, como el isotipo
let abaI = 0, abaAbierto = true, abaEntrada = false; // abierto de arranque: el abanico se ve aunque no corra ninguna animación

function pintaAbanico(){
  $("#abaFan").innerHTML = BROCHAS.map((b,i) =>
    `<button class="aba__b" type="button" data-i="${i}" tabindex="-1" aria-label="Brocha ${b.n}, ${esc(b.nom)}">
       <span class="aba__b__in"><svg viewBox="0 0 80 240" aria-hidden="true"><use href="#b${b.n}"/></svg></span></button>`).join("");

  $$(".aba__b").forEach(b => b.addEventListener("click", () => irABrocha(+b.dataset.i)));
  $("#abaAnt").onclick = () => irABrocha(abaI > 0 ? abaI - 1 : BROCHAS.length - 1);
  $("#abaSig").onclick = () => irABrocha((abaI + 1) % BROCHAS.length);
  $("#abaAlKit").onclick = () => document.querySelector("#kit").scrollIntoView({behavior:sinMovimiento?"auto":"smooth", block:"start"});

  if (window.gsap) gsap.set(".aba__b", {xPercent:-50, transformOrigin:"50% 100%"});
  colocaAbanico(true);
  pintaFichaBrocha(true);

  // teclado
  $("#abaEsc").addEventListener("keydown", e => {
    if (e.key === "ArrowLeft"){ e.preventDefault(); irABrocha(abaI > 0 ? abaI - 1 : BROCHAS.length - 1); }
    if (e.key === "ArrowRight"){ e.preventDefault(); irABrocha((abaI + 1) % BROCHAS.length); }
  });
  arrastraAbanico();
  inclinaBrocha();
  // red de seguridad: la brocha nunca se queda invisible
  setTimeout(() => abreAbanico(), 2600);
  ["pointerdown","keydown"].forEach(ev => $("#abaEsc").addEventListener(ev, abreAbanico, {once:true}));
  if (sinMovimiento) abreAbanico();
}

/* El abanico no gira: conserva su forma. La brocha activa sube y se aclara. */
function poseDe(i){
  return i === abaI
    ? {rotation:0,  y:0,  scale:1,   opacity:1}
    : {rotation:0,  y:24, scale:.965, opacity:0};
}
let abaPrev = 0;

/* La brocha que se va no se apaga: sale girando, como una varilla del abanico,
   y la que entra llega desde el otro lado. Es el paso de una a otra, no un
   cambio de opacidad. */
function colocaAbanico(inmediato, dir){
  dir = dir || 0;
  $$(".aba__b").forEach((el,i) => {
    const on = i === abaI;
    el.style.zIndex = on ? 2 : 1;
    el.style.pointerEvents = on ? "auto" : "none";
    el.setAttribute("aria-current", on ? "true" : "false");
    if (!window.gsap || sinMovimiento || inmediato){
      const est = poseDe(i);
      el.style.transform = `translateX(-50%) rotate(${est.rotation}deg) translateY(${est.y}px) scale(${est.scale})`;
      el.style.opacity = est.opacity;
      return;
    }
    if (on){
      const desde = dir
        ? {rotation: dir * -10, y:-30, scale:.96, opacity:0}
        : {rotation:0, y:24, scale:.965, opacity:0};
      gsap.fromTo(el, desde,
        {rotation:0, y:0, scale:1, opacity:1, duration:.95, delay:dir ? .08 : 0,
         ease:"power3.out", overwrite:"auto"});
    } else if (i === abaPrev && dir){
      /* la que se va sale rápido: si se queda a media opacidad se ve doble */
      gsap.to(el, {rotation: dir * 20, x: dir * -44, y:-46, scale:.9, opacity:0,
        duration:.32, ease:"power2.in", overwrite:"auto"});
    } else {
      gsap.set(el, {rotation:0, y:24, scale:.965, opacity:0, overwrite:"auto"});
    }
  });
}

/* el barrido de luz sobre el papel: el momento que solo pasa aquí */
function barre(){
  const pl = $(".aba__placa"); if (!pl) return;
  pl.classList.remove("barrido");
  void pl.offsetWidth;
  pl.classList.add("barrido");
}

/* la brocha responde al puntero: se inclina un poco y su sombra la sigue */
function inclinaBrocha(){
  const esc = $("#abaEsc"); if (!esc) return;
  const piso = $(".aba__piso");
  const mueve = e => {
    const r = esc.getBoundingClientRect();
    if (!r.width) return;
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    const el = $$(".aba__b")[abaI]; if (!el) return;
    el.style.setProperty("--ty", (x * 15).toFixed(2) + "deg");
    el.style.setProperty("--tx", (-y * 11).toFixed(2) + "deg");
    if (piso) piso.style.transform = `translateX(calc(-50% + ${(x * -22).toFixed(1)}px)) scaleX(${(1 - Math.abs(x) * .14).toFixed(3)})`;
  };
  const suelta = () => {
    const el = $$(".aba__b")[abaI];
    if (el){ el.style.setProperty("--ty","0deg"); el.style.setProperty("--tx","0deg"); }
    if (piso) piso.style.transform = "translateX(-50%) scaleX(1)";
  };
  esc.addEventListener("pointermove", mueve);
  esc.addEventListener("pointerleave", suelta);
  esc.addEventListener("pointerup", suelta);
}

function abreAbanico(){
  /* La brocha ya está puesta y visible desde que se pinta. Esto solo añade
     la entrada: sube un poco. Si no corre, no se pierde nada. */
  if (abaEntrada) return;
  abaEntrada = true;
  if (!window.gsap || sinMovimiento){ colocaAbanico(true); return; }
  const el = $$(".aba__b")[abaI];
  if (!el) return;
  gsap.fromTo(el, {y:30, opacity:0, scale:.98},
    {y:0, opacity:1, scale:1, duration:1.05, ease:"power3.out", overwrite:"auto"});
}

function pintaFichaBrocha(inmediato){
  const b = BROCHAS[abaI];
  const sig = BROCHAS[(abaI + 1) % BROCHAS.length];
  $("#abaSigNom").textContent = sig.corto || sig.nom;
  $("#abaNum").textContent = b.n;
  $("#abaZona").textContent = b.zona;
  $("#abaNombre").textContent = b.nom;
  $("#abaDesc").textContent = b.desc;
  $("#abaTip").textContent = b.tip;
  $("#abaRostro").innerHTML = rostro(ZONA[b.n]);
  if (!inmediato && window.gsap && !sinMovimiento){
    gsap.fromTo("#abaZona, #abaNombre, #abaDesc, #abaTip",
      {y:14, opacity:0}, {y:0, opacity:1, duration:.6, ease:"power3.out", stagger:.05, overwrite:true});
    gsap.fromTo("#abaNum", {y:12}, {y:0, duration:.5, ease:"power2.out", overwrite:true});
    /* la cara dice dónde va: la zona se marca creciendo, y la cara se endereza */
    const zs = $$("#abaRostro .z.on");
    if (zs.length) gsap.fromTo(zs, {scale:.55, transformOrigin:"50% 50%"},
      {scale:1, duration:.75, ease:"power3.out", stagger:.03, overwrite:"auto"});
    gsap.fromTo("#abaRostro svg", {rotate:-2.4, transformOrigin:"50% 60%"},
      {rotate:0, duration:.9, ease:"power3.out", overwrite:"auto"});
  }
}

function irABrocha(i){
  i = Math.max(0, Math.min(BROCHAS.length - 1, i));
  if (i === abaI) return;
  abaPrev = abaI;
  const dir = i > abaI ? 1 : -1;
  abaI = i;
  colocaAbanico(false, dir);
  pintaFichaBrocha(false);
  barre();
}

/* arrastrar el abanico como se abre un abanico de verdad */
function arrastraAbanico(){
  const esc = $("#abaEsc");
  let x0 = null, base = 0, movido = false;
  esc.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    x0 = e.clientX; base = abaI; movido = false;
    esc.setPointerCapture?.(e.pointerId);
  });
  esc.addEventListener("pointermove", e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 6) movido = true;
    const paso = Math.round(-dx / 70);
    const destino = Math.max(0, Math.min(BROCHAS.length - 1, base + paso));
    if (destino !== abaI) irABrocha(destino);
  });
  const suelta = e => { if (x0 !== null){ x0 = null; try{ esc.releasePointerCapture?.(e.pointerId); }catch{} } };
  esc.addEventListener("pointerup", suelta);
  esc.addEventListener("pointercancel", suelta);
  // que un arrastre no cuente como clic en una brocha
  esc.addEventListener("click", e => { if (movido){ e.stopPropagation(); e.preventDefault(); movido = false; } }, true);
}

/* ---------- 6. LA VITRINA ---------- */
function esqueleto(n = 5){
  return Array.from({length:n}, () => `<div class="esq" aria-hidden="true"><div class="esq__l" style="height:44px;width:60%"></div><div class="esq__l"></div></div>`).join("");
}
function ahorroSistema(){
  const sis = PROD.find(p => p.sku === "SIS1");
  if (!sis) return "";
  const sueltas = PROD.filter(p => p.sku !== "SIS1").reduce((a,p) => a + Number(p.precio), 0);
  return sueltas > sis.precio ? `Sale ${money(sueltas - sis.precio)} menos que comprar las piezas por separado.` : "";
}
const titulo = p => { const [tit, ...r] = p.nombre.split(" · "); return {tit, sub:r.join(" · ")}; };
const descDe = p => (COPY[p.sku]?.desc || "").replace("{AHORRO}", ahorroSistema()).trim();

function placa(p){
  const c = COPY[p.sku] || {}; const z = PIEZAS[p.sku] || null; const {tit, sub} = titulo(p);
  const sello = p.nuevo ? `<span class="sello sello--nuevo">Nuevo</span>` : (c.sello ? `<span class="sello">${esc(c.sello)}</span>` : "");
  const vivo = p.activo !== false;
  const dibujo = !z ? marcaHTML()
    : z.obj ? objHTML(z.obj, tit, `style="--ancho:${z.ancho};--giro:${z.giro}deg;--dy:${z.dy||"0%"}"`)
    : z.foto ? `<figure class="placa__foto" style="--ancho:${z.ancho};--dy:${z.dy||"0%"}"><img src="${esc(z.foto)}" alt="${esc(tit)}" loading="lazy" decoding="async" fetchpriority="low"></figure>`
    : "";
  const escena = vivo
    ? `<button class="placa__esc" type="button" data-ficha="${esc(p.sku)}" aria-label="Ver ${esc(tit)}">${dibujo}</button>`
    : `<div class="placa__esc">${dibujo}</div>`;
  const rotulo = vivo
    ? `<h3><button type="button" data-ficha="${esc(p.sku)}">${esc(tit)}</button></h3>`
    : `<h3>${esc(tit)}</h3>`;
  /* La bolsa esta apagada: cada producto manda a WhatsApp en vez de agregar. */
  const accion = vivo
    ? `<a class="link placa__wa" href="https://wa.me/${WA}?text=${encodeURIComponent("Hola NIXA, quiero preguntar por " + tit + ".")}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>`
    : `<div class="pronto">
        <span>Próximamente</span>
        <a class="link" href="mailto:contacto@nixa.mx?subject=${encodeURIComponent("Avísame cuando esté: " + tit)}">Avísame</a>
      </div>`;
  return `<article class="placa placa-p placa--${z ? z.placa : "hueso"}${vivo ? "" : " placa--pronto"}${dibujo ? "" : " placa--sinfoto"}" data-sku="${esc(p.sku)}" ${z && z.grande ? 'data-grande' : ''}>
    <div class="placa__cab">
      <span class="placa__no num">N° ${NUM[p.sku] || "—"}</span>
    </div>
    ${escena}
    <div class="placa__txt">
      <div>
        ${rotulo}
        ${sub ? `<p class="sub">${esc(sub)}</p>` : ""}
        <span class="precio">${money(p.precio)}</span>
        ${sello}
        ${vivo ? accion : ""}
      </div>
      ${vivo ? "" : accion}
    </div>
  </article>`;
}

async function cargar(){
  const lista = $("#placas");
  lista.innerHTML = esqueleto();
  let data = null, error = null, cfg = null;
  try {
    if (!sb) throw new Error("sin cliente");
    const r = await Promise.all([
      sb.from("productos").select("sku,nombre,precio,activo,nuevo").order("precio",{ascending:false}),
      sb.from("config").select("clave,valor").in("clave",["envio_gratis_desde","envio_gdl","envio_nacional"])
    ]);
    data = r[0].data; error = r[0].error; cfg = r[1].data;
  } catch (e) { error = e; }

  if (cfg) cfg.forEach(({clave,valor}) => {
    const n = Number(valor);
    if (!Number.isFinite(n)) return;
    if (clave === "envio_gratis_desde") ENVIO.gratis_desde = n;
    if (clave === "envio_gdl") ENVIO.gdl = n;
    if (clave === "envio_nacional") ENVIO.nacional = n;
  });

  lista.setAttribute("aria-busy","false");
  if (error || !data || !data.length){
    lista.innerHTML = `<p class="vacio">No pudimos cargar la colección en este momento.
      <br><a class="link" style="margin-top:14px" href="https://wa.me/${WA}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></p>`;
    return;
  }
  /* Los que estan en pausa tambien se muestran: foto, nombre y precio, con
     "Proximamente" en lugar del boton. Asi el campo `activo` deja rastro. */
  PROD = data.filter(p => p.activo !== false);
  const pos = s => { const i = ORDEN.indexOf(s); return i < 0 ? 99 : i; };
  lista.innerHTML = [...data].sort((a,b) => pos(a.sku) - pos(b.sku)).map(placa).join("");
  /* Con una o dos piezas la retícula de tres columnas dejaba un hueco a la
     derecha. La clase la fija el número real de tarjetas que se pintaron. */
  const n = lista.children.length;
  lista.classList.toggle("placas--2", n === 2);
  lista.classList.toggle("placas--1", n === 1);

  $$(".mas[data-sku]").forEach(b => b.onclick = () => agrega(b.dataset.sku, b));
  $$("[data-ficha]").forEach(b => b.onclick = () => abreFicha(b.dataset.ficha));
  inclinaPlacas();

  const kit = PROD.find(p => p.sku === "KIT1");
  if (kit){
    ["#precioKit","#precioHero","#precioBarra"].forEach(s => { const el = $(s); if (el) el.textContent = money(kit.precio); });
  }
  pintaOtraVez();
  pinta();
  revela(lista);
  if (window.gsap && !sinMovimiento){
    /* nada visible puede depender de que una animación corra: solo sube, la opacidad no se toca */
    gsap.from(".placa-p", {y:40, duration:1, ease:"power3.out", stagger:.08, scrollTrigger:{trigger:lista, start:"top 82%", once:true}});
  }
}

/* recompra rápida para quien ya nos compró */
function pintaOtraVez(){
  const caja = $("#otraVez");
  const skus = hist.filter(s => PROD.some(p => p.sku === s)).slice(0, 3);
  if (!skus.length){ caja.hidden = true; return; }
  caja.hidden = false;
  $("#otraVezFila").innerHTML = skus.map(sku => {
    const p = PROD.find(x => x.sku === sku); const {tit} = titulo(p);
    const z = PIEZAS[sku] || null;
    return `<div class="ov">
      <span class="ov__lam">${z && z.obj ? `<img src="${OBJ}/${z.obj}.webp" alt="" loading="lazy">` : ""}</span>
      <div><b>${esc(tit)}</b><small>${money(p.precio)} · lo pediste antes</small></div>
      <button class="mas" type="button" data-sku="${esc(sku)}" aria-label="Volver a pedir ${esc(tit)}">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5v13M1.5 8h13"/></svg></button>
    </div>`;
  }).join("");
  $$("#otraVezFila .mas").forEach(b => b.onclick = () => agrega(b.dataset.sku, b));
  $("#olvidaHist").onclick = () => { hist = []; guarda.escribir("nixa.hist", hist); caja.hidden = true; };
}

function inclinaPlacas(){
  if (!conRaton || sinMovimiento || !window.gsap) return;
  $$(".placa-p").forEach(pl => {
    const obj = pl.querySelector(".obj");
    const rx = gsap.quickTo(pl, "rotationX", {duration:.7, ease:"power3"}), ry = gsap.quickTo(pl, "rotationY", {duration:.7, ease:"power3"});
    const ox = gsap.quickTo(obj, "x", {duration:.9, ease:"power3"}), oy = gsap.quickTo(obj, "y", {duration:.9, ease:"power3"});
    gsap.set(pl, {transformPerspective:1100});
    pl.addEventListener("pointermove", e => {
      const r = pl.getBoundingClientRect(); const px = (e.clientX - r.left)/r.width - .5, py = (e.clientY - r.top)/r.height - .5;
      rx(-py * 5); ry(px * 6); ox(px * 16); oy(py * 12);
    });
    pl.addEventListener("pointerleave", () => { rx(0); ry(0); ox(0); oy(0); });
  });
}

/* ---------- 7. FICHA ---------- */
function abreFicha(sku){
  const p = PROD.find(x => x.sku === sku); if (!p) return;
  const c = COPY[sku] || {incluye:[], cuidado:""};
  const z = PIEZAS[sku] || null;
  const {tit, sub} = titulo(p);
  const waTxt = encodeURIComponent(`Hola NIXA, tengo una duda sobre ${p.nombre}.`);

  const hayFoto = !!(z && (z.foto || z.obj));
  $("#cuerpoModal").innerHTML = `
  <div class="f-grid${hayFoto ? "" : " f-grid--sinfoto"}">
    ${hayFoto ? `<div class="f-escena">
      <div class="placa placa--${z.placa}">
        ${z.obj ? objHTML(z.obj, tit, `style="--ancho:${z.ancho};--giro:${z.giro}deg"`)
          : `<figure class="placa__foto" style="--ancho:${z.ancho};--dy:0%"><img src="${esc(z.foto)}" alt="${esc(tit)}" loading="lazy" decoding="async" fetchpriority="low"></figure>`}
        <span class="fig placa__fig">Fig. ${NUM[sku] || "—"} · ${esc(tit)}</span>
      </div>
    </div>` : ""}
    <div class="f-info">
      <span class="ced ced--linea">${esc(c.sello || sub || "NIXA BEAUTY")}</span>
      <h2 id="tituloModal">${esc(tit)}</h2>
      <div class="f-precio">
        <span class="v">${money(p.precio)}</span>
        <span class="ced">MXN</span>
      </div>
      ${descDe(p) ? `<p class="f-desc">${esc(descDe(p))}</p>` : ""}
      <div class="f-acciones">
        <button class="btn" type="button" id="agregaFicha">Agregar a la bolsa
          <svg class="flecha" viewBox="0 0 13 9" aria-hidden="true"><path d="M0 4.5h11M8 1l3.5 3.5L8 8"/></svg></button>
        <a class="btn btn--linea" href="https://wa.me/${WA}?text=${waTxt}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
      </div>
      <ul class="confia">
        <li>${palomita}<span><b>90 días de garantía.</b> Si falla, te mandamos el reemplazo sin ticket.</span></li>
        <li>${palomita}<span>Te pasamos la forma de pago por WhatsApp.</span></li>
      </ul>
    </div>
  </div>
  <div class="f-bloques">
    ${(z && z.foto) || (c.incluye||[]).length ? `<div>${z && z.foto ? `<figure class="foto"><img src="${esc(z.foto)}" alt="" loading="lazy"></figure>` : ""}
      ${(c.incluye||[]).length ? `<h4>Qué incluye</h4>
      <ul>${(c.incluye||[]).map(i => `<li>${palomita}${esc(i)}</li>`).join("")}</ul>` : ""}</div>` : ""}
    ${c.cuidado ? `<div>
      <h4>Cómo se cuida</h4><p>${esc(c.cuidado)}</p></div>` : ""}
    <div>
      <h4>La promesa NIXA</h4><p>${esc(PROMESA)}</p></div>
    ${(sku==="KIT1"||sku==="SIS1") ? `<div class="diez"><h4>Las diez brochas</h4><ol>${
      BROCHAS.map(b => `<li><span class="n">${b.n}</span><b>${esc(b.nom)}</b><small>${esc(b.zona)}</small></li>`).join("")
    }</ol></div>` : ""}
  </div>`;

  $("#agregaFicha").onclick = () => agrega(sku, $("#agregaFicha"));
  abreCapa($("#modal"));
  $("#modal").scrollTop = 0;
  $("#cerrarModal").focus({preventScroll:true});
}
const cierraFicha = () => cierraCapa($("#modal"));

/* ---------- 8. BOLSA Y CAJA ---------- */
let paso = 1;

/* Agregar NO abre la bolsa: se queda uno comprando y solo avisa que ya
   quedo adentro, con la salida a la bolsa a la mano. Solo el boton de
   "Comprar" de la barra abre la bolsa, porque ahi la intencion es pagar. */
function agrega(sku, boton, abrir){
  bolsa[sku] = (bolsa[sku] || 0) + 1;
  guarda.escribir("nixa.bolsa", bolsa);
  pinta();
  if (boton && !sinMovimiento && window.gsap) gsap.fromTo($("#nBolsa"), {scale:1.5}, {scale:1, duration:.45, ease:"back.out(3)"});
  if (abrir) { vePaso(1); abreBolsa(); return; }
  avisaAgregado(sku);
}

/* ---------- aviso de "ya quedo en la bolsa" ---------- */
const AVISO_CSS = `
.avisado{position:fixed;z-index:75;right:clamp(14px,3vw,28px);left:auto;display:flex;align-items:center;gap:14px;max-width:min(92vw,360px);padding:13px 14px 13px 16px;background:var(--hueso);border:1px solid var(--filete);border-radius:var(--r-caja);box-shadow:0 1px 2px rgba(42,20,23,.05),0 18px 34px -20px rgba(42,20,23,.35);opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .28s var(--ease-io),transform .28s var(--ease-io)}
.avisado.entra{opacity:1;transform:none;pointer-events:auto}
.avisado__tx{flex:1;min-width:0;font:400 13.5px/1.35 var(--sans);color:var(--texto)}
.avisado__tx b{display:block;font:500 14px/1.3 var(--sans);color:var(--cafe);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.avisado__ver{flex:none;border:1px solid var(--arena);background:var(--marfil);color:var(--cafe);font:500 12.5px/1 var(--label);letter-spacing:.02em;padding:9px 13px;border-radius:var(--r-pill);cursor:pointer;transition:background .2s,border-color .2s,color .2s}
.avisado__ver:hover{background:var(--cafe);border-color:var(--cafe);color:var(--marfil)}
.avisado__ver:focus-visible{outline:2px solid var(--cafe);outline-offset:2px}
@media(max-width:560px){.avisado{right:12px;left:12px;max-width:none}}
@media(prefers-reduced-motion:reduce){.avisado{transition:none}}`;

let avisoReloj;
function avisaAgregado(sku){
  let a = $("#avisado");
  if (!a){
    const e = document.createElement("style");
    e.id = "avisado-css"; e.textContent = AVISO_CSS;
    document.head.appendChild(e);
    a = document.createElement("div");
    a.id = "avisado"; a.className = "avisado";
    a.setAttribute("role","status"); a.setAttribute("aria-live","polite");
    document.body.appendChild(a);
  }
  const p = PROD.find(x => x.sku === sku);
  const n = Object.values(bolsa).reduce((x,y) => x+y, 0);
  a.innerHTML =
    '<span class="avisado__tx"><b></b>' + (n > 1 ? "Ya llevas " + n + " en la bolsa" : "Ya está en la bolsa") + '</span>'
  + '<button class="avisado__ver" type="button">Ver bolsa</button>';
  a.querySelector("b").textContent = p ? titulo(p).tit : "Listo";
  /* cuelga del encabezado y alineado con la bolsa: se lee como que el
     producto acaba de caer ahi. */
  const cab = $("#top"), chip = $("#btnBolsa");
  a.style.top = Math.max(12, (cab ? cab.getBoundingClientRect().bottom : 0) + 12) + "px";
  if (chip && innerWidth > 560){
    a.style.right = Math.max(12, Math.round(innerWidth - chip.getBoundingClientRect().right)) + "px";
  } else { a.style.right = ""; }
  a.querySelector(".avisado__ver").onclick = () => { escondeAviso(); vePaso(1); abreBolsa(); };
  requestAnimationFrame(() => a.classList.add("entra"));
  clearTimeout(avisoReloj);
  avisoReloj = setTimeout(escondeAviso, 3600);
}
function escondeAviso(){
  const a = $("#avisado");
  if (a) a.classList.remove("entra");
  clearTimeout(avisoReloj);
}

const subtotal = () => Object.entries(bolsa).reduce((a,[sku,q]) => {
  const p = PROD.find(x => x.sku === sku); return a + (p ? p.precio * q : 0); }, 0);

function costoEnvio(){
  const t = subtotal();
  if (!t) return {costo:0, etiqueta:"", nota:""};
  if (t >= ENVIO.gratis_desde) return {costo:0, etiqueta:"Envío gratis", nota:"Por pasar de " + money(ENVIO.gratis_desde)};
  const cp = ($("#cp")?.value || "").replace(/\D/g,"");
  const gdl = /^(44|45)/.test(cp);
  return gdl
    ? {costo:ENVIO.gdl, etiqueta:"Guadalajara, mismo día", nota:"Si pides antes de las 2 de la tarde"}
    : {costo:ENVIO.nacional, etiqueta:"Todo México, 2 a 4 días", nota:"Por paquetería, con guía para rastrear"};
}

function pinta(){
  const n = Object.values(bolsa).reduce((a,b) => a+b, 0);
  const chip = $("#nBolsa");
  chip.textContent = n;
  chip.dataset.lleno = n > 0 ? "1" : "0";

  let t = 0;
  const filas = Object.entries(bolsa).map(([sku,q]) => {
    const p = PROD.find(x => x.sku === sku); if (!p) return "";
    t += p.precio * q;
    const {tit, sub} = titulo(p);
    const z0 = PIEZAS[sku]||PIEZAS.KIT1;
    const o = z0.foto || (z0.obj ? `${OBJ}/${z0.obj}.webp` : "");
    return `<div class="item${o ? "" : " item--sinfoto"}" style="--i:${Object.keys(bolsa).indexOf(sku)}">
      ${o ? `<span class="item__mini"><img src="${o}" alt="" loading="lazy"></span>` : ""}
      <div>
        <p class="item__nom">${esc(tit)}${sub?`<small>${esc(sub)}</small>`:""}</p>
        <span class="cant">
          <button type="button" data-menos="${esc(sku)}" aria-label="Quitar uno de ${esc(tit)}">−</button>
          <span>${q}</span>
          <button type="button" data-mas="${esc(sku)}" aria-label="Agregar uno de ${esc(tit)}">+</button>
        </span>
      </div>
      <div class="item__der">
        <p class="item__imp">${money(p.precio*q)}</p>
        <button class="item__x" type="button" data-quita="${esc(sku)}">Quitar</button>
      </div>
    </div>`;
  }).join("");

  $("#items").innerHTML = filas ||
    `<p class="vacio" style="text-align:left;padding:26px 0 6px">Tu bolsa está vacía.
     Si no sabes por dónde empezar, el Kit N°1 es buen lugar.</p>`;
  $("#total").textContent = money(t);
  $("#aPaso2").disabled = t === 0;
  $("#aPaso2").style.opacity = t === 0 ? .45 : 1;

  /* Por ahora no se anuncia envío gratis: la barra de progreso desaparece.
     El umbral sigue vivo en el cálculo (js/tienda.js, ENVIO.gratis_desde) para
     no cambiar lo que paga quien ya pasa de él. */
  const barra = $("#envioBarra");
  if (barra) barra.hidden = true;

  $$("[data-quita]").forEach(b => b.onclick = () => { delete bolsa[b.dataset.quita]; guarda.escribir("nixa.bolsa", bolsa); pinta(); });
  $$("[data-mas]").forEach(b => b.onclick = () => { bolsa[b.dataset.mas]++; guarda.escribir("nixa.bolsa", bolsa); pinta(); });
  $$("[data-menos]").forEach(b => b.onclick = () => {
    const k = b.dataset.menos; bolsa[k]--; if (bolsa[k] < 1) delete bolsa[k];
    guarda.escribir("nixa.bolsa", bolsa); pinta();
  });
  if (paso >= 2) pintaEnvio();
  if (paso === 3) pintaResumen();
}

function vePaso(p){
  paso = p;
  $$(".caja__paso").forEach(s => s.hidden = +s.dataset.paso !== p);
  $$("#cajaPasos li").forEach(li => {
    const k = +li.dataset.p;
    li.classList.toggle("activo", k === p);
    li.classList.toggle("hecho", k < p);
  });
  $("#tituloBolsa").textContent = p === 1 ? "Tu bolsa" : p === 2 ? "Tu entrega" : "Tu pago";
  $("#cajaCed").textContent = p === 1 ? "Lo que llevas" : p === 2 ? "A dónde lo mandamos" : "Último paso";
  const cuerpo = $(".bolsa__cuerpo"); if (cuerpo) cuerpo.scrollTop = 0;
  if (p >= 2) pintaEnvio();
  if (p === 3) pintaResumen();
}

function pintaEnvio(){
  const e = costoEnvio();
  if (!e.etiqueta){ $("#envioOp").innerHTML = ""; return; }
  $("#envioOp").innerHTML = `<span class="envio-op__t">Envío</span>
    <div class="eo ${e.costo ? "" : "gratis"}">
      <div><b>${esc(e.etiqueta)}</b><small>${esc(e.nota)}</small></div>
      <span class="v">${e.costo ? money(e.costo) : "Gratis"}</span>
    </div>`;
}

function pintaResumen(){
  const t = subtotal(), e = costoEnvio(), tot = t + e.costo;
  const lineas = Object.entries(bolsa).map(([sku,q]) => {
    const p = PROD.find(x => x.sku === sku); if (!p) return "";
    return `<div class="resumen__r"><span>${q} × ${esc(titulo(p).tit)}</span><b>${money(p.precio*q)}</b></div>`;
  }).join("");
  $("#resumen").innerHTML = lineas +
    `<div class="resumen__r"><span>${esc(e.etiqueta || "Envío")}</span><b>${e.costo ? money(e.costo) : "Gratis"}</b></div>
     <div class="resumen__r resumen__r--tot"><span>Total</span><b>${money(tot)}</b></div>
     <div class="resumen__dir"><b>${esc($("#nom").value.trim())}</b>${esc($("#dir").value.trim())}${
        $("#cp").value ? " · CP " + esc($("#cp").value.trim()) : ""}<br>${esc($("#tel").value.trim())}</div>`;
  $("#pagarTotal").textContent = money(tot);
}

/* capas */
let devuelveFoco = null;
function abreCapa(el, clase = "abierto"){
  devuelveFoco = document.activeElement;
  el.classList.add(clase);
  el.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  if (window.__lenis) window.__lenis.stop();
}
function cierraCapa(el, clase = "abierto"){
  el.classList.remove(clase);
  el.setAttribute("aria-hidden","true");
  if (!$(".bolsa.abierta") && !$(".modal.abierto") && !$(".hoja-tel.abierta")){ document.body.style.overflow = ""; if (window.__lenis) window.__lenis.start(); }
  if (devuelveFoco) { try { devuelveFoco.focus({preventScroll:true}); } catch {} }
}
function abreBolsa(){
  escondeAviso();
  pinta();
  $("#telon").classList.add("abierto");
  abreCapa($("#bolsa"), "abierta");
  $("#cerrarBolsa").focus({preventScroll:true});
}
function cierraBolsa(){
  $("#telon").classList.remove("abierto");
  cierraCapa($("#bolsa"), "abierta");
}

/* validación amable */
function valida(){
  let ok = true;
  const v = id => $("#"+id).value.trim();
  const marca = (campo, mal) => { $(campo).classList.toggle("mal", mal); if (mal) ok = false; };
  marca("#cNom", !v("nom"));
  marca("#cTel", v("tel").replace(/\D/g,"").length !== 10);
  marca("#cCp",  v("cp").replace(/\D/g,"").length !== 5);
  marca("#cMail", !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v("mail")));
  marca("#cDir", v("dir").length < 8);
  return ok ? {nom:v("nom"), tel:v("tel").replace(/\D/g,""), cp:v("cp").replace(/\D/g,""), mail:v("mail"), dir:v("dir")} : null;
}

async function pagar(){
  const msj = $("#msjPedido");
  const items = Object.entries(bolsa);
  if (!items.length){ msj.className = "msj mal"; msj.textContent = "Tu bolsa está vacía."; return; }
  const d = valida();
  if (!d){ vePaso(2); msj.textContent = ""; $(".campo.mal input, .campo.mal textarea")?.focus(); return; }

  const e = costoEnvio();
  const lineas = items.map(([sku,q]) => {
    const p = PROD.find(x => x.sku === sku);
    return {sku, titulo:p.nombre, precio:Number(p.precio), cantidad:q};
  });
  const total = subtotal() + e.costo;

  $("#pagar").disabled = true;
  msj.className = "msj"; msj.textContent = "Preparando tu pedido…";

  // 1. queda registrado en el panel. No se le promete nada al cliente por esto.
  let pedidoId = null;
  try {
    const {data} = await sb.from("pedidos").insert({
      canal:"Tienda NIXA", comprador:d.nom,
      sku:items.map(i => i[0]).join("+"),
      cantidad:items.reduce((a,b) => a + b[1], 0),
      total, estado:"pendiente_pago",
      datos:{telefono:d.tel, correo:d.mail, direccion:d.dir, cp:d.cp,
             envio:{costo:e.costo, etiqueta:e.etiqueta}, items:Object.fromEntries(items)}
    }).select("id").single();
    pedidoId = data?.id ?? null;
    hist = [...new Set([...items.map(i => i[0]), ...hist])].slice(0, 6);
    guarda.escribir("nixa.hist", hist);
  } catch {}

  // 2. El pedido se cierra por WhatsApp: es el unico paso que hoy pasa de verdad.
  //    No hay cobro en linea, asi que aqui no se promete apartado ni folio: se
  //    manda el resumen y el cliente decide si lo cierra por ahi.
  const renglones = lineas.map(l => `- ${l.cantidad} x ${l.titulo}: ${money(l.precio * l.cantidad)}`).join("\n");
  const texto = [
    "Hola NIXA, quiero cerrar mi pedido:",
    renglones,
    `Envío: ${e.costo ? money(e.costo) : "gratis"}`,
    `Total: ${money(total)}`,
    "",
    `Nombre: ${d.nom}`,
    `Dirección: ${d.dir}`,
    `CP: ${d.cp}`,
    `Teléfono: ${d.tel}`,
    `Correo: ${d.mail}`,
    pedidoId ? `Folio: ${pedidoId}` : ""
  ].filter(Boolean).join("\n");
  const enlace = `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`;

  $("#pagar").disabled = false;
  msj.className = "msj";
  msj.innerHTML = `Te abrimos WhatsApp con el resumen de tu pedido. El pago y la entrega se cierran ahí.
    <a class="link" style="margin-top:10px" href="${enlace}" target="_blank" rel="noopener">Abrir WhatsApp</a>`;
  window.open(enlace, "_blank", "noopener");
}

/* Vuelta de un cobro que ya no existe. La tienda NO tiene cobro en linea:
   ningun enlace de la pagina genera ?pago=, y la funcion crear-pago del
   backend responde sin_configurar. Esto solo atiende una URL vieja que
   llegue con ?pago= (un marcador guardado, o la vuelta de un intento
   anterior a hoy). Se queda porque se llama al cargar y una URL asi si
   puede llegar de fuera; si algun dia se borra, hay que quitar tambien
   la llamada de la linea del cargar(). */
function revisaVuelta(){
  const q = new URLSearchParams(location.search);
  const estado = q.get("pago");
  if (!estado) return;
  const pend = guarda.leer("nixa.pendiente", null);
  if (estado === "exito"){
    bolsa = {}; guarda.escribir("nixa.bolsa", bolsa);
    try { localStorage.removeItem("nixa.pendiente"); } catch {}
    abreCapa($("#ayuda"), "abierta");
    $("#pasoAyuda").textContent = "Listo";
    $("#cuerpoAyuda").innerHTML = `<div class="reco">
      <h3 id="tituloAyuda">Gracias. Ya es tuyo.</h3>
      <p class="razon">Tu pago se registró${pend?.id ? " con el folio " + pend.id : ""}. Te llega el comprobante por correo y te escribimos por WhatsApp en cuanto salga el paquete.</p>
      <div style="margin-top:20px"><button class="btn btn--ancho" type="button" id="otraVez">Seguir viendo</button></div></div>`;
    $("#otraVez").onclick = () => { cierraAyuda(); limpiaUrl(); };
  } else {
    abreCapa($("#ayuda"), "abierta");
    $("#pasoAyuda").textContent = "El pago no se completó";
    $("#cuerpoAyuda").innerHTML = `<div class="reco">
      <h3 id="tituloAyuda">No se completó el pago.</h3>
      <p class="razon">Tu bolsa sigue como la dejaste, no se cobró nada. Puedes intentar otra vez o escribirnos y lo cerramos contigo.</p>
      <div style="display:grid;gap:11px;margin-top:22px">
        <button class="btn btn--ancho" type="button" id="otraVez">Intentar de nuevo</button>
        <a class="btn btn--linea btn--ancho" href="https://wa.me/${WA}" target="_blank" rel="noopener">Escribirnos</a>
      </div></div>`;
    $("#otraVez").onclick = () => { cierraAyuda(); limpiaUrl(); vePaso(3); abreBolsa(); };
  }
  pinta();
}
const limpiaUrl = () => history.replaceState({}, "", location.pathname);

/* ---------- 9. AYUDANTE ---------- */
const PREG = [
  {q:"¿Empiezas de cero o ya tienes brochas?", nota:"Con esto sabemos si te conviene el kit o una pieza suelta.",
   o:[["cero","Empiezo de cero"],["tengo","Ya tengo brochas"],["chico","Quiero algo chico para probar"]]},
  {q:"¿Te maquillas diario o para salir?", nota:"Si es regalo, piensa en quien lo va a usar.",
   o:[["diario","Diario, o casi"],["salir","Para salir"]]},
  {q:"¿Es para ti o de regalo?", nota:"",
   o:[["mi","Para mí"],["regalo","De regalo"],["todo","Lo quiero todo"]]}
];
let resp = [];

function recomienda([inicio, uso, quien]){
  if (quien === "regalo") return {sku:"SIS1", razon:"Para regalar, la rutina completa: no falta nada, del polvo a las pestañas, y sale más barato que las piezas por separado."};
  if (quien === "todo")   return {sku:"SIS1", razon:"Si lo quieres todo, junto sale más barato. Es lo que regalamos nosotros cuando queremos quedar bien."};
  if (inicio === "chico") return {sku:"RIZ1", razon:"Para probar sin gastar mucho, el rizador: abre la mirada sin pellizcar. Si te gusta cómo hacemos las cosas, después vienes por el kit."};
  if (inicio === "cero")  return {sku:"KIT1", razon: uso === "diario"
    ? "Empiezas de cero y te maquillas diario: con el Kit N°1 tienes las diez que se usan, de la base a las cejas, y ninguna que sobre."
    : "Empiezas de cero: el Kit N°1 trae las diez que se usan, con el número y el oficio en el mango para no adivinar."};
  if (uso === "diario")   return {sku:"ESP4", razon:"Ya tienes brochas y te maquillas diario: lo que se gasta son las esponjas. Cuatro te duran el año y la base queda sin marcas."};
  return {sku:"LAV1", razon:"Ya tienes brochas; lo que las acaba es lavarlas mal. Con el tapete sueltan el producto sin maltratarse y te duran años."};
}

function pintaAyuda(){
  const c = $("#cuerpoAyuda"), i = resp.length;
  if (i < PREG.length){
    const q = PREG[i];
    $("#pasoAyuda").textContent = `Pregunta ${i+1} de ${PREG.length}`;
    c.innerHTML = `<h3 id="tituloAyuda">${q.q}</h3>
      ${q.nota ? `<p class="nota">${q.nota}</p>` : ""}
      <div class="opcs">${q.o.map(([v,t],k) => `<button class="opc" type="button" data-v="${v}" style="--i:${k}">${t}</button>`).join("")}</div>
      ${i ? '<button class="link" type="button" id="atras" style="margin-top:18px">Pregunta anterior</button>' : ""}`;
    c.querySelectorAll(".opc").forEach(b => b.onclick = () => { resp.push(b.dataset.v); pintaAyuda(); });
    const a = $("#atras"); if (a) a.onclick = () => { resp.pop(); pintaAyuda(); };
    c.querySelector(".opc")?.focus({preventScroll:true});
    return;
  }
  const {sku, razon} = recomienda(resp);
  const p = PROD.find(x => x.sku === sku);
  $("#pasoAyuda").textContent = "Nuestra recomendación";
  const waTxt = encodeURIComponent(p ? `Hola NIXA, me recomendaron ${p.nombre} y tengo una duda.` : "Hola NIXA, ayúdenme a elegir.");
  if (!p){
    c.innerHTML = `<div class="reco"><h3 id="tituloAyuda">Casi.</h3>
      <p class="razon">Todavía no carga la colección. Escríbenos y te decimos en el momento.</p>
      <div style="margin-top:20px"><a class="btn btn--ancho" href="https://wa.me/${WA}?text=${waTxt}" target="_blank" rel="noopener">Preguntarnos por WhatsApp</a></div>
      <button class="link" type="button" id="otraVez" style="margin-top:18px">Empezar de nuevo</button></div>`;
  } else {
    const {tit, sub} = titulo(p);
    const z0 = PIEZAS[sku]||PIEZAS.KIT1;
    const o = z0.foto || (z0.obj ? `${OBJ}/${z0.obj}.webp` : "");
    c.innerHTML = `<div class="reco">
      <span class="ced">Nosotros te diríamos</span>
      <h3 id="tituloAyuda">Empieza por aquí.</h3>
      <div class="reco__prod">
        ${o ? `<span class="lam"><img src="${o}" alt="" loading="lazy"></span>` : ""}
        <b>${esc(tit)}${sub?`<small>${esc(sub)}</small>`:""}</b>
        <span class="precio">${money(p.precio)}</span>
      </div>
      <p class="razon">${esc(razon)}</p>
      <div style="display:grid;gap:11px;margin-top:22px">
        <button class="btn btn--ancho" type="button" id="agregaReco">Agregarlo a la bolsa</button>
        <a class="btn btn--linea btn--ancho" href="https://wa.me/${WA}?text=${waTxt}" target="_blank" rel="noopener">Preguntarnos por WhatsApp</a>
      </div>
      <button class="link" type="button" id="otraVez" style="margin-top:18px">Volver a empezar</button></div>`;
    $("#agregaReco").onclick = () => { cierraAyuda(); agrega(sku); };
  }
  $("#otraVez").onclick = () => { resp = []; pintaAyuda(); };
}
const abreAyuda   = () => { resp = []; pintaAyuda(); abreCapa($("#ayuda"), "abierta"); };
const cierraAyuda = () => cierraCapa($("#ayuda"), "abierta");

/* ---------- preguntas ---------- */
function pintaFaq(){
  const cats = ["Todo", ...new Set(FAQ.map(f => f.c))];
  if ($("#faqFiltros")) $("#faqFiltros").innerHTML = cats.map((c,i) =>
    `<button type="button" role="tab" data-c="${esc(c)}" class="${i===0?"activo":""}" aria-selected="${i===0}">${esc(c)}</button>`).join("");
  $("#preg").innerHTML = FAQ.map((f,i) =>
    `<details data-c="${esc(f.c)}"><summary><span class="qn num">${String(i+1).padStart(2,"0")}</span><span>${esc(f.q)}</span>
      <i><svg viewBox="0 0 14 14"><path d="M7 1v12M1 7h12"/></svg></i></summary>
      <p class="resp">${esc(f.r)}</p></details>`).join("");
  $$("#faqFiltros button").forEach(b => b.onclick = () => {
    const c = b.dataset.c;
    $$("#faqFiltros button").forEach(x => { const on = x === b; x.classList.toggle("activo", on); x.setAttribute("aria-selected", on); });
    $$("#preg details").forEach(d => { d.hidden = c !== "Todo" && d.dataset.c !== c; if (d.hidden) d.open = false; });
  });
  $$(".preg details").forEach(d => {
    const r = d.querySelector(".resp");
    d.querySelector("summary").addEventListener("click", e => {
      if (sinMovimiento || !window.gsap) return;
      e.preventDefault();
      if (d.open){
        gsap.to(r, {height:0, opacity:0, duration:.42, ease:"power2.inOut", onComplete(){ d.open = false; gsap.set(r, {clearProps:"height,opacity"}); }});
      } else {
        d.open = true;
        gsap.from(r, {height:0, opacity:0, duration:.55, ease:"power3.out", onComplete(){ gsap.set(r, {clearProps:"height,opacity"}); }});
      }
    });
  });
}

/* ---------- 10. MOVIMIENTO ---------- */
let io = null;
function revela(raiz){
  const els = (raiz || document).querySelectorAll(".rev:not(.visto), .rev-marca:not(.visto), .sep:not(.visto)");
  if (sinMovimiento){ els.forEach(e => e.classList.add("visto")); window.__revListo = true; return; }
  try{
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add("visto"); io.unobserve(e.target); }
    }), {rootMargin:"0px 0px -10% 0px", threshold:.08});
    els.forEach(el => io.observe(el));
  }catch(err){
    /* sin IntersectionObserver el contenido no puede quedarse escondido */
    els.forEach(el => el.classList.add("visto"));
  }
  window.__revListo = true;
}
function titulosPorLineas(){
  if (sinMovimiento || !window.gsap || typeof SplitText === "undefined") return;
  $$("h2.rev").forEach(h => {
    try {
      const s = new SplitText(h, {type:"lines", linesClass:"linea-int"});
      s.lines.forEach(l => { const m = document.createElement("span"); m.className = "linea-mask"; l.parentNode.insertBefore(m, l); m.appendChild(l); });
      h.classList.add("lineas");
      gsap.from(s.lines, {yPercent:110, duration:1, ease:"power3.out", stagger:.09, scrollTrigger:{trigger:h, start:"top 88%", once:true}});
    } catch {}
  });
}
if (sinMovimiento) document.documentElement.classList.add("sin-anim");

/* El telon de entrada es adorno, no contenido. Se levantaba solo dentro de
   animaciones(), y esa funcion se sale antes si el telefono pide menos
   movimiento o si GSAP no llego del CDN: la tienda se quedaba en negro.
   Aqui se quita por las malas en esos dos casos, y hay un plazo por si la
   animacion arranca y se atora a la mitad. */
function quitaTelon(){
  const t = document.getElementById("telonEntrada");
  if (t) t.style.display = "none";
  document.body.classList.add("sin-telon");
}
if (sinMovimiento || !window.gsap) quitaTelon();
setTimeout(() => {
  const t = document.getElementById("telonEntrada");
  if (t && getComputedStyle(t).display !== "none") quitaTelon();
}, 3500);

function animaciones(){
  if (sinMovimiento || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis){
    const lenis = new Lenis({lerp:.1, wheelMultiplier:1, smoothWheel:true});
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const el = document.querySelector(id); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, {offset:-70, duration:1.2});
    }));
  }

  /* entrada. Cada capa anima su propia propiedad:
     .obj__in = entrada, .obj__flota = flotar, .obj = ratón. */
  const telon = $("#telonEntrada");
  const yaVisto = (() => { try { return sessionStorage.getItem("nixa.telon"); } catch { return null; } })();
  const tl = gsap.timeline({defaults:{ease:"power3.out"}});
  if (telon && !yaVisto){
    try { sessionStorage.setItem("nixa.telon", "1"); } catch {}
    tl.to(telon.querySelector("svg"), {opacity:1, duration:.32, ease:"power1.out"})
      .to(telon.querySelector("svg"), {scale:1.12, opacity:0, duration:.4, ease:"power2.in"}, "+=.18")
      .to(telon, {yPercent:-100, duration:.7, ease:"power4.inOut"}, "-=.22")
      .set(telon, {display:"none"});
  } else if (telon){ telon.style.display = "none"; }

  const objs = $$(".escena .obj");
  tl.from(objs.map(o => o.querySelector(".obj__in")),
    {y:90, opacity:0, rotation:(i, el) => +el.closest(".obj").dataset.giro + 10, duration:1.4, stagger:.1, ease:"power4.out"},
    telon && !yaVisto ? "-=.55" : 0)
    .from(".escena .sello-giro", {scale:.6, opacity:0, duration:1, ease:"back.out(1.6)"}, "-=1");

  document.fonts.ready.then(() => {
    try {
      if (typeof SplitText !== "undefined" && !HERO_V3){
        const s = new SplitText("#heroTitulo", {type:"lines", linesClass:"linea-int"});
        s.lines.forEach(l => { const m = document.createElement("span"); m.className = "linea-mask"; l.parentNode.insertBefore(m, l); m.appendChild(l); });
        tl.from(".portada .linea-int", {yPercent:110, duration:1.1, ease:"power3.out", stagger:.1}, telon && !yaVisto ? 1.4 : .15);
      }
    } catch {}
  });

  // flotar: vive en .obj__flota, nunca choca con el ratón
  $$(".obj").forEach((o,i) => {
    const f = o.querySelector(".obj__flota"); if (!f) return;
    gsap.to(f, {y: 8 + (i%4)*4, rotation: (i%2 ? 1.4 : -1.4), duration: 3.2 + (i%5)*.55,
      yoyo:true, repeat:-1, ease:"sine.inOut", delay: i*.35});
  });

  // ratón: vive en .obj, solo x/y, y siempre vuelve a cero
  if (conRaton){
    const escena = $("#escena");
    const qs = objs.map(o => ({
      x:gsap.quickTo(o, "x", {duration:1.2, ease:"power3"}),
      y:gsap.quickTo(o, "y", {duration:1.2, ease:"power3"}), p:+o.dataset.prof || 1
    }));
    const centro = () => qs.forEach(q => { q.x(0); q.y(0); });
    $(".portada").addEventListener("pointermove", e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = escena.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width/2)) / r.width, py = (e.clientY - (r.top + r.height/2)) / r.height;
      qs.forEach(q => { q.x(px * 40 * q.p); q.y(py * 26 * q.p); });
    });
    $(".portada").addEventListener("pointerleave", centro);
    // si el ratón se va de la ventana o pierdes el foco, las piezas regresan solas
    document.addEventListener("mouseleave", centro);
    addEventListener("blur", centro);
    document.addEventListener("visibilitychange", () => { if (document.hidden) centro(); });
  }

  if (!HERO_V3){
    gsap.to("#escena", {yPercent:12, ease:"none", scrollTrigger:{trigger:".portada", start:"top top", end:"bottom top", scrub:.6}});
    gsap.to(".portada__txt", {yPercent:-6, opacity:.2, ease:"none", scrollTrigger:{trigger:".portada", start:"top top", end:"bottom top", scrub:.6}});
  }

  // el abanico se abre solo cuando lo ves, una vez
  ScrollTrigger.create({trigger:"#abanico", start:"top 70%", once:true, onEnter:abreAbanico});

  // kit: pins y lista se señalan entre sí
  const activaPin = k => {
    $$(".pin").forEach(p => p.classList.toggle("activo", p.dataset.pin === k));
    $$("#incluye li").forEach(l => l.classList.toggle("activo", l.dataset.pin === k));
  };
  $$(".pin").forEach(p => { p.addEventListener("pointerenter", () => activaPin(p.dataset.pin)); p.addEventListener("click", () => activaPin(p.dataset.pin)); });
  $$("#incluye li").forEach(l => l.addEventListener("pointerenter", () => activaPin(l.dataset.pin)));
  $("#kitEscena").addEventListener("pointerleave", () => activaPin(null));
  $("#mapaCard").innerHTML = rostro("mejillas") + "<b>Mapa del rostro</b>";
  gsap.from(".kit__placa .obj, .kit__placa .mapa-card", {y:50, opacity:0, duration:1.2, stagger:.12, ease:"power3.out", scrollTrigger:{trigger:"#kitEscena", start:"top 78%", once:true}});

  if (conRaton){
    const esc2 = $(".kit__placa"), tres = [$(".obj--kit"), $(".obj--esp2"), $("#mapaCard")].filter(Boolean);
    const q = tres.map((o,i) => ({x:gsap.quickTo(o,"x",{duration:1,ease:"power3"}), y:gsap.quickTo(o,"y",{duration:1,ease:"power3"}), p:[.5,1.2,.8][i]}));
    esc2.addEventListener("pointermove", e => { const r = esc2.getBoundingClientRect();
      const px=(e.clientX-(r.left+r.width/2))/r.width, py=(e.clientY-(r.top+r.height/2))/r.height;
      q.forEach(k => { k.x(px*22*k.p); k.y(py*16*k.p); }); });
    esc2.addEventListener("pointerleave", () => q.forEach(k => { k.x(0); k.y(0); }));

    $$(".btn, .mas").forEach(b => {
      const qx = gsap.quickTo(b, "x", {duration:.5, ease:"power3"}), qy = gsap.quickTo(b, "y", {duration:.5, ease:"power3"});
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); qx((e.clientX - (r.left + r.width/2)) * .18); qy((e.clientY - (r.top + r.height/2)) * .28); });
      b.addEventListener("pointerleave", () => { qx(0); qy(0); });
    });
  }

  /* El certificado se inclina como una tarjeta que traes en la mano. La perspectiva
     ya estaba puesta en .cert y no la usaba nadie.
     REGLA DE ORO: el giro vive en .cert__hoja, NO en .cert — .cert ya usa transform
     para su entrada, y dos animaciones nunca escriben la misma propiedad del mismo
     elemento (ese fue el bug de la portada). */
  const cert = $(".cert"), hoja = $(".cert__hoja");
  if (conRaton && cert && hoja){
    const rx = gsap.quickTo(hoja, "rotationX", {duration:.9, ease:"power3"}),
          ry = gsap.quickTo(hoja, "rotationY", {duration:.9, ease:"power3"});
    cert.addEventListener("pointermove", e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = cert.getBoundingClientRect();
      ry(((e.clientX - (r.left + r.width/2)) / r.width) * 9);
      rx(((e.clientY - (r.top + r.height/2)) / r.height) * -6);
    });
    const plano = () => { rx(0); ry(0); };
    cert.addEventListener("pointerleave", plano);
    document.addEventListener("mouseleave", plano);
    addEventListener("blur", plano);
    document.addEventListener("visibilitychange", () => { if (document.hidden) plano(); });
  }

  $$("[data-cuenta]").forEach(el => {
    // odometro: siempre la misma cantidad de digitos, para que lo de al lado no brinque
    const meta = parseInt(el.dataset.cuenta, 10), digitos = String(meta).length, obj = {v:0};
    const pinta = n => String(n).padStart(digitos, "0");
    /* El numero real va escrito desde el HTML: si GSAP no llega o el disparador
       no salta, la garantia nunca se queda en "00 dias". */
    el.textContent = String(meta);
    if (!window.gsap || !window.ScrollTrigger) return;
    /* El odometro no se pone en 00 al cargar: arranca cuando la tarjeta entra en
       pantalla. Antes de eso se lee 90, no 00. Si el disparador no salta, se queda 90. */
    gsap.fromTo(obj, {v:0}, {v:meta, duration:1.4, ease:"power2.out", immediateRender:false,
      scrollTrigger:{trigger:el, start:"top 85%", once:true, onEnter(){ el.textContent = pinta(0); }},
      onUpdate(){ el.textContent = pinta(Math.round(obj.v)); }, onComplete(){ el.textContent = String(meta); }});
  });
}

/* ---------- 11. ARRANQUE ---------- */
const abreMenu   = () => { $("#menu").classList.add("abierto"); $("#btnMenu").setAttribute("aria-expanded","true"); document.body.style.overflow = "hidden"; };
const cierraMenu = () => { $("#menu").classList.remove("abierto"); $("#btnMenu").setAttribute("aria-expanded","false"); document.body.style.overflow = ""; };
$("#btnMenu").onclick = abreMenu;
$$("[data-cierra-menu], #menu a").forEach(a => a.addEventListener("click", cierraMenu));

$("#btnBolsa").onclick = () => { vePaso(1); abreBolsa(); };
$("#cerrarBolsa").onclick = cierraBolsa;
$("#telon").onclick = cierraBolsa;
$("#cerrarModal").onclick = cierraFicha;
$("#verKit").onclick  = () => document.querySelector("#kit").scrollIntoView({behavior:"smooth"});
$("#verKit2").onclick = (e) => { e.preventDefault(); window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent("Hola NIXA, quiero saber del Kit N°1."), "_blank", "noopener"); };
$("#agregaKit").onclick = () => agrega("KIT1", $("#agregaKit"));
$("#barraComprar").onclick = () => document.querySelector("#kit").scrollIntoView({behavior:"smooth"});
$("#btnAyuda").onclick = abreAyuda;
$("#btnAyudaTop").onclick = abreAyuda;
$("#btnAyudaPie").onclick = abreAyuda;
$$("[data-abre-ayuda]").forEach(b => b.addEventListener("click", () => { cierraMenu(); abreAyuda(); }));
$("#cerrarAyuda").onclick = cierraAyuda;
$("#ayuda").onclick = e => { if (e.target.id === "ayuda") cierraAyuda(); };

$("#aPaso2").onclick  = () => { if (subtotal() > 0) vePaso(2); };
$("#aPaso1").onclick  = () => vePaso(1);
$("#aPaso3").onclick  = () => { if (valida()) vePaso(3); else $(".campo.mal input, .campo.mal textarea")?.focus(); };
$("#aPaso2b").onclick = () => vePaso(2);
$("#pagar").onclick   = pagar;

["nom","tel","dir","cp","mail"].forEach(id => {
  const el = $("#"+id);
  el.addEventListener("input", () => { el.closest(".campo").classList.remove("mal"); if (id === "cp") pintaEnvio(); });
});

document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if ($("#ayuda").classList.contains("abierta")) return cierraAyuda();
  if ($("#bolsa").classList.contains("abierta")) return cierraBolsa();
  if ($("#modal").classList.contains("abierto")) return cierraFicha();
  if ($("#menu").classList.contains("abierto")) cierraMenu();
});

// WhatsApp: dudas, soporte y seguimiento. La caja está en la página.
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
if ($("#waGarantia")) $("#waGarantia").href = waLink("Hola NIXA, tengo una duda sobre la garantía.");
$("#waFaq").href      = waLink("Hola NIXA, tengo una pregunta antes de comprar.");
["#waPie","#waMenu","#waBarra"].forEach(s => { const a = $(s); if (a) a.href = `https://wa.me/${WA}`; });
$("#certFolio").textContent = "NX-" + String(new Date().getFullYear()).slice(2) + "-" + String(Math.floor(Math.random()*900+100));

let tic = false;
/* alScroll corre en CADA cuadro del scroll. Antes pedía offsetHeight dos veces,
   scrollHeight una y volvía a buscar las secciones oscuras en el DOM, o sea cuatro
   cálculos de layout forzados por cuadro. Ahora todo eso se mide una vez y solo se
   vuelve a medir al cambiar de tamaño la ventana. */
const elTop = $("#top"), elPie = $(".pie"), elProg = $("#progreso"),
      elAyuda = $("#btnAyuda"), elBarra = $("#barraMov"), elPortada = $(".portada");
/* la página entera es crema: ya no hay secciones oscuras bajo la cabecera */
const oscuras = [];
let altoPortada = 0, altoTop = 84, largoScroll = 1, esNoche = false;
function mide(){
  altoPortada = elPortada.offsetHeight;
  altoTop = elTop.offsetHeight;
  largoScroll = document.documentElement.scrollHeight - innerHeight;
}
mide();
addEventListener("resize", mide, {passive:true});
document.fonts && document.fonts.ready.then(mide);

function alScroll(){
  const y = scrollY;
  document.body.classList.toggle("arriba", y < altoPortada - 90);
  elTop.classList.toggle("pegada", y > 24);
  elProg.style.transform = `scaleX(${largoScroll > 0 ? Math.min(1, y / largoScroll) : 0})`;
  const pie = elPie.getBoundingClientRect();
  elAyuda.classList.toggle("visible", y > innerHeight * .8 && pie.top > innerHeight - 40);
  elBarra.classList.toggle("visible", y > innerHeight * .9);
  /* histéresis: una vez oscura, la cabecera necesita 30px de más para volver a
     aclararse. Sin esto parpadeaba en el borde exacto de la garantía y del pie,
     y cada parpadeo arrastraba medio segundo de transición. */
  const h = altoTop + 38, m = esNoche ? 30 : 0;
  const oscuro = oscuras.some(s => { const r = s.getBoundingClientRect(); return r.top <= h + m && r.bottom >= h - m; });
  // "top--noche", NO "noche": `.noche` es la clase de las secciones oscuras y le
  // metía a la cabecera su padding y su position:relative, rompiéndole el sticky.
  if (oscuro !== esNoche){ esNoche = oscuro; elTop.classList.toggle("top--noche", oscuro); }
  tic = false;
}
addEventListener("scroll", () => { if (!tic){ requestAnimationFrame(alScroll); tic = true; } }, {passive:true});

pintaAbanico();
pintaFaq();
alScroll();
revela();
animaciones();
document.fonts.ready.then(titulosPorLineas);
vePaso(1);
pinta();
cargar().then(() => { mide(); revisaVuelta(); });

})();
