// Número de WhatsApp de la clínica en formato internacional, sin "+" ni espacios (ej. "573001234567").
// Mientras esté vacío, el formulario muestra el mensaje listo para dictarlo por teléfono.
const WHATSAPP = "573105581478";

// Hora actual en Bogotá para el indicador "abiertos ahora"
(function(){
  const el = document.getElementById('now');
  const fmt = new Intl.DateTimeFormat('es-CO',{hour:'numeric',minute:'2-digit',timeZone:'America/Bogota'});
  const tick = () => { el.textContent = `Son las ${fmt.format(new Date())} en Bogotá y estamos abiertos`; };
  tick(); setInterval(tick, 30000);
})();

// Solicitud de cita
const form = document.getElementById('cita-form');
const msg = document.getElementById('form-msg');
function setError(input, text){
  input.setAttribute('aria-invalid', text ? 'true' : 'false');
  document.getElementById('e-' + input.name).textContent = text;
}
form.nombre.addEventListener('input', () => setError(form.nombre, ''));
form.tel.addEventListener('input', () => setError(form.tel, ''));
form.datos.addEventListener('change', () => setError(form.datos, ''));
form.addEventListener('submit', e => {
  e.preventDefault();
  const nombre = form.nombre.value.trim(), tel = form.tel.value.trim();
  const digitos = tel.replace(/\D/g, '');
  setError(form.nombre, nombre ? '' : 'Escribe tu nombre.');
  setError(form.tel, !tel ? 'Escribe tu celular.' : (digitos.length < 7 ? 'Revisa el número: le faltan dígitos.' : ''));
  setError(form.datos, form.datos.checked ? '' : 'Para enviar la solicitud, marca la autorización de datos.');
  const primero = form.querySelector('[aria-invalid="true"]');
  if (primero) { msg.hidden = true; primero.focus(); return; }
  const texto = `Hola, quiero pedir una cita.\nNombre: ${nombre}\nCelular: ${tel}\nMascota: ${form.mascota.value.trim() || '—'} (${form.especie.value})\nMotivo: ${form.motivo.value.trim() || '—'}`;
  msg.hidden = false;
  if (WHATSAPP) {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    msg.textContent = 'Abrimos WhatsApp con tu solicitud. Envía el mensaje y te confirmamos la hora.';
  } else {
    msg.innerHTML = 'Llámanos al <a href="tel:+576016881334"><strong>(601) 688 1334</strong></a> y te damos la hora en la misma llamada.';
  }
});

// Barra fija del celular: solo cuando los botones del inicio ya no se ven
(function(){
  const bar = document.querySelector('.callbar');
  new IntersectionObserver(([en]) => bar.classList.toggle('hide', en.isIntersecting))
    .observe(document.querySelector('.hero .actions'));
})();

// Bordes líquidos: cada onda se asienta una vez al entrar en pantalla
(function(){
  // Same command structure in every path so the browser can interpolate them
  const wave = (a,b,c,d,e) => `M0,${a} C240,${b} 480,${b} 720,${c} S1200,${d} 1440,${e} L1440,60 L0,60 Z`;
  const rest = [
    wave(34,8,30,52,22), wave(24,48,30,6,36),
    wave(30,10,36,54,20), wave(40,14,24,50,28)
  ];
  const swell = [
    wave(58,-4,46,60,2), wave(4,60,44,-6,58),
    wave(56,-6,50,60,0), wave(60,0,40,60,6)
  ];
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canMorph = !reduce && CSS.supports('d', 'path("M0 0")');
  const io = canMorph && new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const i = +en.target.dataset.liquid % rest.length;
      en.target.querySelector('.liquid path').animate(
        [{ d: `path("${swell[i]}")` }, { d: `path("${rest[i]}")` }],
        { duration: 1100, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
      );
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-liquid]').forEach(sec => {
    const i = +sec.dataset.liquid % rest.length;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'liquid');
    svg.setAttribute('viewBox', '0 0 1440 60');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', rest[i]);   // static resting shape: what reduced-motion and Safari show
    svg.appendChild(path);
    sec.prepend(svg);
    if (io) io.observe(sec);
  });
})();

// Guía de urgencia: cualquier señal marcada cambia la respuesta a "llama ya"
(function(){
  const box = document.getElementById('urg-result');
  if (!box) return;
  const inputs = [...document.querySelectorAll('#urgencia input[name="senal"]')];
  const update = () => { box.dataset.state = inputs.some(i => i.checked) ? 'urgent' : 'none'; };
  inputs.forEach(i => i.addEventListener('change', update));
  update();
})();

// Menú: marcar la sección visible
(function(){
  const links = [...document.querySelectorAll('.nav ul a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
      const a = map.get(en.target.id);
      if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section').forEach(el => io.observe(el));
})();

// Fotos: si no cargan, se quitan y queda el color de fondo (reemplaza los onerror en línea)
document.querySelectorAll('img[data-fallback]').forEach(img => {
  const drop = () => img.remove();
  if (img.complete && img.naturalWidth === 0) drop();
  else img.addEventListener('error', drop, { once: true });
});
