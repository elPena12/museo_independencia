import { openModal } from "./modal.js";

/** Los navegadores solo permiten su texto nativo en beforeunload. */
export function createExitWarning({ shouldWarn, save }) {
  let approved = false;
  let dialog = null;
  let listening = false;
  function beforeUnload(event) {
    if (approved || !shouldWarn()) return;
    save();
    event.preventDefault();
    event.returnValue = "";
  }
  function refresh() {
    const needed = !approved && shouldWarn();
    if (needed === listening) return;
    listening = needed;
    if (needed) window.addEventListener("beforeunload", beforeUnload);
    else window.removeEventListener("beforeunload", beforeUnload);
  }
  function navigate(url) {
    save();
    approved = true;
    refresh();
    location.assign(url);
  }
  function request(url) {
    if (!shouldWarn()) { navigate(url); return; }
    if (dialog) return;
    const m = openModal({ className: "modal-small exit-warning", label: "Advertencia", closeButton: false,
      onClose: () => { dialog = null; } });
    dialog = m;
    m.body.innerHTML = `
      <span class="exit-symbol" aria-hidden="true">⚠</span>
      <h2 class="modal-title">Advertencia</h2>
      <p class="exit-question">¿Usted prefiere permanecer en la ignorancia de su historia?</p>
      <p>La realidad del país no desaparece porque dejemos de mirarla.</p>
      <p>Si sales antes de terminar no logras tu diploma del cronista.</p>
      <div class="exit-actions">
        <button type="button" class="btn btn-primary" data-stay>Quedarme y conocer la verdad</button>
        <button type="button" class="btn btn-danger-ghost" data-leave>Prefiero no saber - salir</button>
      </div>`;
    m.body.querySelector('[data-stay]').onclick = () => m.close("stay");
    m.body.querySelector('[data-leave]').onclick = () => { m.close("leave"); navigate(url); };
    m.focusFirst();
  }
  document.addEventListener("click", (event) => {
    const a = event.target.closest?.("a[href]");
    if (!a || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || a.download || (a.target && a.target !== "_self")) return;
    const url = new URL(a.href, location.href);
    if (!/^https?:$/.test(url.protocol) || (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) || !shouldWarn()) return;
    event.preventDefault();
    request(url.href);
  });
  window.addEventListener("pageshow", () => { approved = false; refresh(); });
  return { refresh, request, navigate };
}
