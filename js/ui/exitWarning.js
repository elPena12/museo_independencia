import { openModal } from "./modal.js";

export function createExitWarning({ shouldWarn, save }) {
  let approved = false;
  let dialog = null;
  let listening = false;
  let backPending = false;

  const HISTORY_KEY = "__cronistaExitGuard";

  // Advertencia nativa al cerrar o recargar la página.
  function beforeUnload(event) {
    if (approved || !shouldWarn()) return;

    save();
    event.preventDefault();
    event.returnValue = "";
  }

  // Agrega una entrada de protección al historial.
  function protectHistory() {
    if (approved || !shouldWarn() || backPending) return;

    if (history.state?.[HISTORY_KEY]) return;

    try {
      history.pushState(
        {
          ...history.state,
          [HISTORY_KEY]: true
        },
        "",
        location.href
      );
    } catch (error) {
      console.warn("No se pudo proteger el historial:", error);
    }
  }

  // Actualiza la protección de salida.
  function refresh() {
    const needed = !approved && shouldWarn();

    if (needed !== listening) {
      listening = needed;

      if (needed) {
        window.addEventListener("beforeunload", beforeUnload);
      } else {
        window.removeEventListener("beforeunload", beforeUnload);
      }
    }

    if (needed) protectHistory();
  }

  // Autoriza la navegación y guarda el progreso.
  function navigate(url) {
    approved = true;
    backPending = false;

    save();
    refresh();

    location.assign(url);
  }

  // Regresa a la página anterior sin otra advertencia.
  function navigateBack() {
    approved = true;
    backPending = false;

    save();
    refresh();

    history.back();
  }

  // Ventana personalizada de advertencia.
  function request(url, fromBack = false) {
    if (!shouldWarn()) {
      if (fromBack) navigateBack();
      else navigate(url);

      return;
    }

    if (dialog) return;

    const m = openModal({
      className: "modal-small exit-warning",
      label: "Advertencia",
      closeButton: false,

      onClose: (reason) => {
        dialog = null;

        // Si decide quedarse, restablece la protección.
        if (reason !== "leave") {
          backPending = false;
          protectHistory();
        }
      }
    });

    dialog = m;

    m.body.innerHTML = `
      <span class="exit-symbol" aria-hidden="true">⚠</span>

      <h2 class="modal-title">Advertencia</h2>

      <p class="exit-question">
        ¿Usted prefiere permanecer en la ignorancia de su historia?
      </p>

      <p>
        La realidad del país no desaparece porque dejemos de mirarla.
      </p>

      <p>
        Si sales antes de terminar no logras tu diploma del cronista.
      </p>

      <div class="exit-actions">

        <button
          type="button"
          class="btn btn-primary"
          data-stay
        >
          Quedarme y conocer la verdad
        </button>

        <button
          type="button"
          class="btn btn-danger-ghost"
          data-leave
        >
          Prefiero no saber - salir
        </button>

      </div>
    `;

    // Permanecer en el videojuego.
    m.body.querySelector("[data-stay]").onclick = () => {
      m.close("stay");
    };

    // Confirmar la salida.
    m.body.querySelector("[data-leave]").onclick = () => {
      m.close("leave");

      if (fromBack) {
        navigateBack();
      } else {
        navigate(url);
      }
    };

    m.focusFirst();
  }

  // Detecta el botón regresar del navegador.
  window.addEventListener("popstate", (event) => {
    if (approved) return;

    // Ignora la navegación hacia la entrada protegida.
    if (event.state?.[HISTORY_KEY]) return;

    // Si obtuvo el diploma, permite regresar normalmente.
    if (!shouldWarn()) {
      navigateBack();
      return;
    }

    // Evita abrir varias advertencias.
    if (backPending) return;

    backPending = true;

    // Si ya existe una advertencia, reutiliza el flujo.
    if (dialog) {
      dialog.close("leave");
    }

    request(null, true);
  });

  // Intercepta los enlaces que abandonan el videojuego.
  document.addEventListener("click", (event) => {
    const a = event.target.closest?.("a[href]");

    if (
      !a ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      a.download ||
      (a.target && a.target !== "_self")
    ) {
      return;
    }

    const url = new URL(a.href, location.href);

    if (
      !/^https?:$/.test(url.protocol) ||
      (
        url.origin === location.origin &&
        url.pathname === location.pathname &&
        url.search === location.search
      ) ||
      !shouldWarn()
    ) {
      return;
    }

    event.preventDefault();

    request(url.href);
  });

  // Reactiva la protección al regresar al videojuego.
  window.addEventListener("pageshow", () => {
    approved = false;
    backPending = false;
    refresh();
  });

  return {
    refresh,
    request,
    navigate
  };
}
