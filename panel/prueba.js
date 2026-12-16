/* ============================================================
   MODO PRUEBA · panel v4
   Sirve para ver y tocar el panel completo sin base de datos:
   la misma pantalla, el mismo código, con datos inventados y
   sin escribir nada en ningún lado. Se abre con doble clic.
   Para intentar la base de verdad: agregar ?real=1 a la URL.
   ============================================================ */
(function () {
  if (/[?&]real=1/.test(location.search)) return;
  window.MODO_PRUEBA = true;

  const TZ = 'America/Mexico_City';
  const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const dia = n => { const t = new Date(hoy() + 'T12:00:00'); t.setDate(t.getDate() + n); return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(t); };
  const ts = (n, h) => dia(n) + 'T' + (h || '10:00') + ':00-06:00';

  const DB = {
    config: [
      { clave: 'tipo_cambio', valor: '17.7' },
      { clave: 'importacion_impuesto', valor: '0.335' },
      { clave: 'importacion_flete_usd_kg', valor: '7' },
      { clave: 'importacion_peso_kit_kg', valor: '0.45' }
    ],
    productos: [
      { sku: 'KIT1', nombre: 'Kit N°1 · diez brochas y estuche', precio: 298, costo: 142, activo: true },
      { sku: 'GUASHA', nombre: 'Luna · gua sha de acero', precio: 349, costo: 118, activo: true },
      { sku: 'SET4', nombre: 'Set de cuatro · para viaje', precio: 189, costo: 76, activo: true },
      { sku: 'MINI', nombre: 'Mini kit · tres brochas', precio: 219, costo: 98, activo: false }
    ],
    inventario: [
      { sku: 'KIT1', cantidad: 24 }, { sku: 'GUASHA', cantidad: 11 },
      { sku: 'SET4', cantidad: 0 }, { sku: 'MINI', cantidad: 6 }
    ],
    tareas: [
      { id: 1, titulo: 'Cerrar el precio del Kit N°1 con el proveedor de Guadalajara', responsable: 'Alan', fecha: dia(0), detalle: 'Pidió la cotización por 50 sets. Falta confirmar el flete.', estado: 'pendiente', prioridad: 1, creado: ts(-6) },
      { id: 2, titulo: 'Subir las fotos del shoot a la tienda', responsable: 'Majo', fecha: dia(0), detalle: 'Elegir seis: tres del kit abierto y tres de las manos.', estado: 'pendiente', prioridad: 2, creado: ts(-4) },
      { id: 3, titulo: 'Probar el empaque de la gua sha', responsable: 'Majo', fecha: dia(-2), detalle: 'La caja llegó con una esquina golpeada.', estado: 'pendiente', prioridad: 1, creado: ts(-9) },
      { id: 4, titulo: 'Abrir la cuenta de Mercado Libre', responsable: 'Alan', fecha: dia(3), estado: 'pendiente', prioridad: 2, creado: ts(-3) },
      { id: 5, titulo: 'Escribir los textos de la ficha del kit', responsable: 'Majo', fecha: null, estado: 'pendiente', prioridad: 3, creado: ts(-2) },
      { id: 6, titulo: 'Esperar el muestreo de la brocha dorada', responsable: 'Alan', fecha: null, estado: 'espera', prioridad: 2, creado: ts(-11) },
      { id: 7, titulo: 'Registrar el gasto del estuche', responsable: 'Alan', fecha: dia(-1), estado: 'hecha', prioridad: 3, creado: ts(-8), cerrado: ts(-1, '18:40') }
    ],
    caja_saldo: [{ saldo: 1840, puso_alan: 2400, puso_majo: 2400, gastado: 2960 }],
    caja_socios: [{ balance_alan: 0, puesto_alan: 2400, puesto_majo: 2400, total_puesto: 4800, reembolsado_alan: 0, reembolsado_majo: 0 }],
    caja: [
      { id: 6, tipo: 'gasto', quien: 'Majo', concepto: 'Muestras de estuche con el impresor', monto: 980, fecha: dia(-2), comprobante: 'foto de la nota', capturo: 'Majo' },
      { id: 5, tipo: 'gasto', quien: 'Alan', concepto: 'Flete de la primera caja', monto: 1260, fecha: dia(-4), comprobante: 'guía DHL', capturo: 'Alan' },
      { id: 4, tipo: 'gasto', quien: 'Majo', concepto: 'Brochas de muestra', monto: 720, fecha: dia(-7), capturo: 'Majo' },
      { id: 3, tipo: 'aportacion', quien: 'Majo', concepto: 'Mitad de la caja', monto: 2400, fecha: dia(-12), capturo: 'Majo' },
      { id: 2, tipo: 'aportacion', quien: 'Alan', concepto: 'Mitad de la caja', monto: 2400, fecha: dia(-12), capturo: 'Alan' },
      { id: 1, tipo: 'venta', quien: 'Alan', concepto: 'Venta de prueba en persona', monto: 298, fecha: dia(-1), capturo: 'Alan' }
    ],
    ventas: [
      { id: 5, fecha: dia(0), canal: 'En persona', sku: 'KIT1', cantidad: 1, precio: 298, comision: 0, envio: 0, neto: 298 },
      { id: 4, fecha: dia(-1), canal: 'Mercado Libre', sku: 'KIT1', cantidad: 1, precio: 320, comision: 6.8, envio: 38, neto: 275.2 },
      { id: 3, fecha: dia(-3), canal: 'Mercado Libre', sku: 'GUASHA', cantidad: 1, precio: 349, comision: 10.86, envio: 38, neto: 300.14 },
      { id: 2, fecha: dia(-5), canal: 'TikTok Shop', sku: 'KIT1', cantidad: 2, precio: 298, comision: 47.68, envio: 0, neto: 548.32 },
      { id: 1, fecha: dia(-6), canal: 'En persona', sku: 'SET4', cantidad: 1, precio: 189, comision: 0, envio: 0, neto: 189 }
    ],
    compras: [
      { id: 3, fecha: dia(-4), proveedor: 'Estuches GDL', sku: 'KIT1', cantidad: 50, costo_unitario: 38, total: 1900, factura: false },
      { id: 2, fecha: dia(-9), proveedor: 'Acero Tlaquepaque', sku: 'GUASHA', cantidad: 25, costo_unitario: 96, total: 2400, factura: true },
      { id: 1, fecha: dia(-14), proveedor: 'Brochas Yiwu', sku: 'KIT1', cantidad: 30, costo_unitario: 142, total: 4260, factura: false }
    ],
    pedidos: [
      { id: 5, fecha: dia(0), comprador: 'Renata Ochoa', total: 367, canal: 'Tienda', estado: 'nuevo', sku: 'KIT1', cantidad: 1, datos: { direccion: 'Av. Chapultepec 210, Col. Americana, GDL', telefono: '33 1234 5678' } },
      { id: 4, fecha: dia(0), comprador: 'Diego Lara', total: 298, canal: 'Mercado Libre', id_externo: 'ML-2291', estado: 'preparando', sku: 'KIT1', cantidad: 1, datos: { direccion: 'Calle Hidalgo 44, Tlaquepaque', telefono: '33 8765 4321' } },
      { id: 3, fecha: dia(-1), comprador: 'Ana Sofía Ruiz', total: 349, canal: 'Tienda', estado: 'enviado', sku: 'GUASHA', cantidad: 1, datos: { direccion: 'Av. Patria 1200, Zapopan', telefono: '33 4455 6677' } },
      { id: 2, fecha: dia(-4), comprador: 'Mariana Cárdenas', total: 487, canal: 'Tienda', estado: 'entregado', sku: 'KIT1+SET4', cantidad: 2, datos: { direccion: 'Calle Colon 8, Guadalajara' } },
      { id: 1, fecha: dia(-6), comprador: 'Prueba interna', total: 298, canal: 'Tienda', estado: 'cancelado', sku: 'KIT1', cantidad: 1, datos: {} }
    ],
    mensajes: [
      { id: 4, autor: 'Renata O.', texto: '¿El kit viene con estuche? Quiero regalarlo el sábado.', fecha: ts(0, '08:12'), atendido: false, necesita_jarvis: false },
      { id: 3, autor: 'Diego L.', texto: 'Ya pagué por Mercado Libre, ¿cuándo sale?', fecha: ts(0, '09:40'), atendido: false, necesita_jarvis: false },
      { id: 2, autor: 'Majo', texto: 'Subí tres fotos nuevas al Drive, échales un ojo.', fecha: ts(-1, '19:05'), atendido: true, necesita_jarvis: true },
      { id: 1, autor: 'Ana Sofía R.', texto: 'Llegó perfecto, gracias.', fecha: ts(-2, '13:20'), atendido: true, necesita_jarvis: false }
    ],
    bitacora: [
      { id: 8, autor: 'Alan', texto: 'Pedido de Renata Ochoa entró por la tienda: Kit N°1, envío a Guadalajara.', origen: 'panel', fecha: ts(0, '08:15') },
      { id: 7, autor: 'Majo', texto: 'Muestra de estuche aprobada. El impresor manda 20 la próxima semana.', origen: 'telegram', fecha: ts(-1, '18:40') },
      { id: 6, autor: 'Alan', texto: 'Caja · pagó Majo las muestras de estuche: $980.', origen: 'panel', fecha: ts(-2, '12:10') },
      { id: 5, autor: 'Jarvis', texto: 'Revisión del catálogo: SET4 está en cero y sigue activo en la tienda.', origen: 'panel', fecha: ts(-3, '09:00') },
      { id: 4, autor: 'Majo', texto: 'Llegó la caja del proveedor. 24 kits completos.', origen: 'telegram', fecha: ts(-4, '16:25') },
      { id: 3, autor: 'Alan', texto: 'Compra: 50 estuches a $38 c/u en Estuches GDL ($1,900).', origen: 'panel', fecha: ts(-4, '11:02') }
    ],
    proveedores: [
      { id: 5, nombre: 'Brochas Yiwu (Alibaba)', etapa: 'muestra_en_casa', para: 'KIT1', contacto: 'sales@yiwubrush.example', precio_usd: 12.4, costo_puesto: 402, muestra_pedida: dia(-24), prueba_pelos: null, actualizado: ts(-1) },
      { id: 4, nombre: 'Estuches GDL', etapa: 'elegido', para: 'KIT1', contacto: 'WhatsApp +52 33 1111 2222', precio_usd: null, costo_puesto: 38, muestra_pedida: null, prueba_pelos: null, actualizado: ts(-2) },
      { id: 3, nombre: 'Acero Tlaquepaque', etapa: 'cotizando', para: 'GUASHA', contacto: 'ventas@acerotlaquepaque.example', precio_usd: 5.8, costo_puesto: null, muestra_pedida: null, prueba_pelos: null, actualizado: ts(-5) },
      { id: 2, nombre: 'Cosmética del Norte', etapa: 'muestra_pedida', para: 'KIT1', contacto: 'compras@cosmeticanorte.example', precio_usd: 14.9, costo_puesto: null, muestra_pedida: dia(-31), prueba_pelos: null, actualizado: ts(-9) },
      { id: 1, nombre: 'Proveedor de prueba', etapa: 'descartado', para: 'SET4', contacto: '', precio_usd: 9, costo_puesto: null, actualizado: ts(-20) }
    ]
  };

  const clon = x => JSON.parse(JSON.stringify(x));
  const tablaDe = t => (DB[t] = DB[t] || []);

  function ejecuta(tabla, e) {
    const filas = tablaDe(tabla);
    const pasa = r => e.filtros.every(([c, op, v]) => {
      const x = r[c];
      if (op === 'eq') return x === v || String(x) === String(v);
      if (op === 'neq') return x !== v;
      if (op === 'in') return (v || []).some(y => y === x || String(y) === String(x));
      if (op === 'contains') return Array.isArray(x) ? (v || []).every(y => x.includes(y)) : String(x || '').includes(v);
      if (op === 'gte') return x >= v;
      if (op === 'lte') return x <= v;
      if (op === 'is') return x === v;
      return true;
    });
    let out = [];
    if (e.tipo === 'select') out = filas.filter(pasa);
    if (e.tipo === 'insert') {
      const nuevos = (Array.isArray(e.payload) ? e.payload : [e.payload]).map(p => Object.assign({ id: (filas.at(-1)?.id || 0) + 1 }, p));
      filas.push(...nuevos); out = nuevos;
    }
    if (e.tipo === 'update') { out = filas.filter(pasa); out.forEach(r => Object.assign(r, e.payload)); }
    if (e.tipo === 'delete') { out = filas.filter(pasa); out.forEach(r => { const i = filas.indexOf(r); if (i >= 0) filas.splice(i, 1); }); }
    (e.ordenes || []).slice().reverse().forEach(([c, dir]) => out.sort((a, b) => {
      const x = a[c], y = b[c];
      if (x == null && y == null) return 0;
      if (x == null) return 1; if (y == null) return -1;
      return (x > y ? 1 : x < y ? -1 : 0) * dir;
    }));
    if (e.limite) out = out.slice(0, e.limite);
    out = clon(out);
    if (e.single) return { data: out[0] || null, error: null };
    return { data: out, error: null };
  }

  function consulta(tabla) {
    const e = { filtros: [], ordenes: [], limite: null, tipo: 'select', payload: null, single: null };
    const api = {
      select() { return api; },
      insert(p) { e.tipo = 'insert'; e.payload = p; return api; },
      update(p) { e.tipo = 'update'; e.payload = p; return api; },
      delete() { e.tipo = 'delete'; return api; },
      upsert(p) { e.tipo = 'insert'; e.payload = p; return api; },
      eq(c, v) { e.filtros.push([c, 'eq', v]); return api; },
      neq(c, v) { e.filtros.push([c, 'neq', v]); return api; },
      in(c, v) { e.filtros.push([c, 'in', v]); return api; },
      contains(c, v) { e.filtros.push([c, 'contains', v]); return api; },
      gte(c, v) { e.filtros.push([c, 'gte', v]); return api; },
      lte(c, v) { e.filtros.push([c, 'lte', v]); return api; },
      is(c, v) { e.filtros.push([c, 'is', v]); return api; },
      match(o) { Object.entries(o || {}).forEach(([c, v]) => e.filtros.push([c, 'eq', v])); return api; },
      order(c, o) { e.ordenes.push([c, o && o.ascending === false ? -1 : 1]); return api; },
      limit(n) { e.limite = n; return api; },
      single() { e.single = 'one'; return api; },
      maybeSingle() { e.single = 'maybe'; return api; },
      then(res, rej) { try { return Promise.resolve(ejecuta(tabla, e)).then(res, rej); } catch (err) { return Promise.reject(err).then(res, rej); } }
    };
    return api;
  }

  const sesion = { data: { session: { user: { id: 'demo-0001', email: 'demo@nixa.mx' } } }, error: null };
  const cliente = {
    from: tabla => consulta(tabla),
    storage: { from: () => ({ createSignedUrls: async rutas => ({ data: (rutas || []).map(p => ({ path: p, signedUrl: null })), error: null }), remove: async () => ({ error: null }) }) },
    auth: {
      getSession: async () => sesion,
      signOut: async () => ({ error: null }),
      signInWithPassword: async () => ({ data: null, error: { message: 'Modo prueba: no se entra a la base.' } }),
      updateUser: async () => ({ data: null, error: null })
    }
  };
  window.supabase = { createClient: () => cliente };

  /* aviso fijo: queda claro que nada de esto es real ni se guarda */
  const pinta = () => {
    if (document.getElementById('avisoPrueba')) return;
    const s = document.createElement('style');
    s.textContent = '.aviso-prueba{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;gap:10px;align-items:center;' +
      'background:#401F24;color:#F2ECE1;border-radius:999px;padding:9px 15px;font:500 11.5px/1 "Instrument Sans",system-ui,sans-serif;' +
      'letter-spacing:.02em;box-shadow:0 10px 26px -12px rgba(64,31,36,.5)}' +
      '.aviso-prueba b{font-weight:600}' +
      '.aviso-prueba a{color:#F2ECE1;opacity:.75;text-decoration:underline;text-underline-offset:3px}' +
      '@media(max-width:640px){.aviso-prueba{left:10px;right:10px;bottom:78px;justify-content:center;font-size:11px}}' +
      '.aviso-prueba.en-flujo{position:static;left:auto;right:auto;bottom:auto;margin:0 0 16px;border-radius:2px;' +
      'justify-content:flex-start;gap:8px;flex-wrap:wrap;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;padding:9px 12px}' +
      '.aviso-prueba.en-flujo span{text-transform:none;letter-spacing:.01em;opacity:.85}';
    document.head.appendChild(s);
    const a = document.createElement('div');
    a.className = 'aviso-prueba'; a.id = 'avisoPrueba';
    a.innerHTML = '<b>Modo prueba</b><span>datos inventados · no se guarda nada</span><a href="?real=1">base real</a>';
    /* en el teléfono va en el flujo, arriba del contenido: una píldora flotante
       tapaba las tarjetas y la barra inferior */
    const principal = document.querySelector('main.wrap');
    if (principal && window.matchMedia('(max-width:700px)').matches) {
      a.classList.add('en-flujo');
      principal.insertBefore(a, principal.firstChild);
    } else {
      document.body.appendChild(a);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pinta); else pinta();

  /* El ajuste de inventario no avisa en el panel real; aquí sí, porque en modo
     prueba el toque no quedó en ningún lado y hay que saberlo en el momento. */
  window.addEventListener('load', () => {
    const origAnota = window.anotaAjuste;
    if (typeof origAnota !== 'function') return;
    window.anotaAjuste = function (sku, desde, hasta) {
      const d = hasta - desde;
      if (d) { const t = window.toast; if (typeof t === 'function') t('Inventario ajustado'); }
      return origAnota(sku, desde, hasta);
    };
  });

  /* Los avisos del panel tienen que decir la verdad: en modo prueba nada se
     guarda en la base, así que cada confirmación lo dice. */
  window.addEventListener('load', () => {
    const original = window.toast;
    if (typeof original !== 'function') return;
    window.toast = function (t) { return original(String(t) + ' · modo prueba: no se guardó'); };
  });
})();
