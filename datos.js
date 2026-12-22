// Todo lo que cambia está aquí. Oferta decidida el 2026-12-22 (ver Decisoes.md de P.OF-Kit-Negocio).
// Aquí NO va ningún número de cuenta: los datos de transferencia se dan solo por WhatsApp.
(function (g) {
  const K = {
    whatsapp: '524181583827',
    mercadopago: { basico: '', paquete: '', pro: '' },   // cuando existan los links de Mercado Pago
    niveles: {
      basico: { nombre: 'Costos Claros', precio: 197, palabra: 'CLAROS' },
      paquete: { nombre: 'Costos Claros + Cobra Sin Pena', precio: 294, palabra: 'CLAROS PAQUETE' },
      pro: { nombre: 'Costos Claros PRO (con 1 año de Cotizador Pro)', precio: 590, antes: 684, palabra: 'CLAROS PRO' },
    },
  };
  K.okMP = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && ['mpago.la', 'link.mercadopago.com.mx', 'www.mercadopago.com.mx'].includes(x.hostname); } catch (e) { return false; } };
  K.texto = (n) => { const v = K.niveles[n]; return `Hola, quiero ${v.palabra} ($${v.precio}). Voy a pagar por transferencia.`; };
  K.wa = (n) => `https://wa.me/${K.whatsapp}?text=${encodeURIComponent(K.texto(n))}`;
  K.destino = (n) => (K.okMP(K.mercadopago[n]) ? K.mercadopago[n] : K.wa(n));
  // La misma cuenta que hace la hoja
  K.cuenta = ({ insumos, empaque, minutos, hora, meta, cobras }) => {
    const n = (x) => Math.max(0, Number(x) || 0), m = Math.min(90, n(meta)) / 100;
    const costo = Math.round((n(insumos) + n(empaque) + n(minutos) / 60 * n(hora)) * 100) / 100;
    return { costo, precio: Math.ceil(Math.round(costo / (1 - m) * 100) / 100), queda: Math.round((n(cobras) - costo) * 100) / 100 };
  };
  g.CC = K;
  if (typeof module !== 'undefined') module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
