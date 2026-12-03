import { openModal } from "./modal.js";

export const PORTAL_URL = "https://sergioandresruizf-source.github.io/Museos_Bogota_Historia/";

/** Escena simbólica del florero: no pretende reconstruir literalmente el hecho histórico. */
export function openFloreroPortal({ onTravel, onStay, audio }) {
  const m = openModal({ className: "florero-modal", label: "El portal de la Independencia", dismissible: false, closeButton: false });
  m.body.innerHTML = `
    <span class="eyebrow">— 35 % · Un instante que cambió la historia</span>
    <h2 class="modal-title">El florero de la <em>Independencia</em></h2>
    <div class="florero-stage" aria-hidden="true">
      <div class="florero-gateway"></div>
      <div class="florero-plinth"></div>
      <svg class="florero-vase" viewBox="0 0 120 160">
        <defs><linearGradient id="ceramic"><stop stop-color="#bdad88"/><stop offset=".42" stop-color="#fff6df"/><stop offset="1" stop-color="#b8a785"/></linearGradient></defs>
        <path d="M35 10 Q60 3 85 10 L82 24 Q75 39 81 52 C119 89 105 124 74 140 L78 151 H42 L46 140 C15 124 1 89 39 52 Q45 39 38 24Z" fill="url(#ceramic)" stroke="#886c37" stroke-width="3"/>
        <ellipse cx="60" cy="11" rx="25" ry="7" fill="#5b4935" stroke="#d3ae5a" stroke-width="3"/>
        <path d="M38 25H82 M30 62Q60 75 90 62 M24 111Q60 125 96 111 M43 147H77" fill="none" stroke="#b38b42" stroke-width="4"/>
        <path d="M60 76L79 82V99Q76 112 60 117Q44 112 41 99V82Z" fill="#234b70" stroke="#b38b42" stroke-width="2"/>
        <path d="M60 84Q47 93 60 104Q73 93 60 84M49 92L71 92M60 84V110" fill="none" stroke="#e9c96c" stroke-width="2"/>
      </svg>
      <div class="florero-shards">${Array.from({length: 12}, (_, i) => { const a = Math.PI * (i / 11); return `<i style="--dx:${Math.round(Math.cos(a)*145)}px;--dy:${Math.round(-Math.sin(a)*105-12)}px;--rot:${(i-6)*77}deg"></i>`; }).join("")}</div>
      <div class="florero-flash"></div>
    </div>
    <p class="florero-status" role="status" aria-live="polite">El florero está a punto de caer…</p>
    <div class="florero-actions" hidden>
      <button type="button" class="btn btn-primary" data-travel>Entrar al portal</button>
      <button type="button" class="btn btn-ghost" data-stay>Continuar en el museo</button>
    </div>`;
  const stage = m.body.querySelector('.florero-stage');
  const status = m.body.querySelector('.florero-status');
  const actions = m.body.querySelector('.florero-actions');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer, countdown, impact, reveal, remaining = 5, finished = false;
  function finish(travel) {
    if (finished) return;
    finished = true;
    clearTimeout(timer); clearTimeout(impact); clearTimeout(reveal); clearInterval(countdown);
    m.close(travel ? 'travel' : 'stay');
    if (travel) onTravel(); else onStay();
  }
  m.body.querySelector('[data-travel]').onclick = () => finish(true);
  m.body.querySelector('[data-stay]').onclick = () => finish(false);
  function showPortal() {
    stage.classList.add('portal-open');
    actions.hidden = false;
    const update = () => { status.textContent = `El portal se ha abierto. Viajarás a Museos Bogotá Historia en ${remaining} s.`; };
    update(); m.focusFirst();
    countdown = setInterval(() => { remaining--; if (remaining > 0) update(); }, 1000);
    timer = setTimeout(() => finish(true), 5000);
  }
  requestAnimationFrame(() => { if (!reduced) stage.classList.add('is-falling'); });
  impact = setTimeout(() => { stage.classList.add('is-broken'); audio?.sfx('seal'); status.textContent = 'El florero se rompe. Una luz emerge de sus fragmentos…'; }, reduced ? 0 : 1450);
  reveal = setTimeout(showPortal, reduced ? 300 : 2700);
  return m;
}
