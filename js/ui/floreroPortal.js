import { openModal, confirmDialog } from "./modal.js";

export const PORTAL_URL = "https://sergioandresruizf-source.github.io/Museos_Bogota_Historia/";

/** Aviso de desbloqueo; no inicia viajes ni temporizadores. */
export function openFloreroPortal({ onStay }) {
  const m = openModal({ className: "modal-small exit-warning", label: "Portal desbloqueado", dismissible: false, closeButton: false });
  m.body.innerHTML = `
    <span class="exit-symbol" aria-hidden="true">✦</span>
    <span class="eyebrow">— 35 % · Un instante que cambió la historia</span>
    <h2 class="modal-title">¡El portal de la Independencia se ha abierto!</h2>
    <p>El florero se ha roto y ha abierto un portal junto a la fuente del patio colonial.</p>
    <p>Podrás regresar al mapa general de museos cuando quieras. Camina sobre el portal para utilizarlo.</p>
    <div class="exit-actions"><button type="button" class="btn btn-primary" data-stay>Continuar en el museo</button></div>`;
  m.body.querySelector('[data-stay]').onclick = () => { m.close("stay"); onStay?.(); };
  m.focusFirst();
  return m;
}

export function confirmPortalTravel() {
  return confirmDialog({
    title: "Viajar al mapa general de museos",
    text: "Estás a punto de regresar al mapa general de museos. Tu progreso quedará guardado y podrás continuar tu partida cuando regreses.",
    confirmText: "Ir al mapa general de museos",
    cancelText: "Quedarme en el museo",
  });
}
