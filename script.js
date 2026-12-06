(() => {
  const STORAGE_KEY = "lista-de-tareas:v1";

  const formulario = document.getElementById("formulario");
  const input = document.getElementById("nueva-tarea");
  const lista = document.getElementById("lista");
  const mensaje = document.getElementById("mensaje");
  const contador = document.getElementById("contador");
  const botonLimpiar = document.getElementById("limpiar");
  const filtros = document.querySelectorAll(".filtro");

  let tareas = cargarTareas();
  let filtroActual = "todas";

  function cargarTareas() {
    try {
      const guardadas = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(guardadas) ? guardadas : [];
    } catch {
      return [];
    }
  }

  function guardarTareas() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
    } catch {
      mostrarMensaje("No se pudo guardar en este navegador.");
    }
  }

  function mostrarMensaje(texto) {
    mensaje.textContent = texto;
    if (texto) {
      setTimeout(() => {
        if (mensaje.textContent === texto) mensaje.textContent = "";
      }, 3000);
    }
  }

  function tareasVisibles() {
    if (filtroActual === "pendientes") return tareas.filter((t) => !t.completada);
    if (filtroActual === "completadas") return tareas.filter((t) => t.completada);
    return tareas;
  }

  function crearItem(tarea) {
    const li = document.createElement("li");
    li.className = "tarea" + (tarea.completada ? " completada" : "");
    li.dataset.id = tarea.id;

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = tarea.completada;
    check.setAttribute("aria-label", "Marcar como completada");

    const texto = document.createElement("span");
    texto.className = "texto";
    texto.textContent = tarea.texto;

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "eliminar";
    eliminar.textContent = "Eliminar";
    eliminar.setAttribute("aria-label", "Eliminar tarea: " + tarea.texto);

    li.append(check, texto, eliminar);
    return li;
  }

  function render() {
    lista.replaceChildren();
    const visibles = tareasVisibles();

    if (visibles.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "vacio";
      vacio.textContent =
        tareas.length === 0 ? "Todavía no hay tareas. ¡Agregá la primera!" : "No hay tareas en este filtro.";
      lista.append(vacio);
    } else {
      visibles.forEach((t) => lista.append(crearItem(t)));
    }

    const pendientes = tareas.filter((t) => !t.completada).length;
    contador.textContent = `${pendientes} pendiente${pendientes === 1 ? "" : "s"} de ${tareas.length}`;
    botonLimpiar.disabled = tareas.every((t) => !t.completada);
  }

  function agregarTarea(texto) {
    const limpio = texto.trim();
    if (!limpio) {
      mostrarMensaje("Escribí algo antes de agregar.");
      return;
    }
    tareas.push({ id: crypto.randomUUID(), texto: limpio, completada: false });
    guardarTareas();
    render();
  }

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    agregarTarea(input.value);
    input.value = "";
    input.focus();
  });

  lista.addEventListener("change", (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    const id = e.target.closest(".tarea").dataset.id;
    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) return;
    tarea.completada = e.target.checked;
    guardarTareas();
    render();
  });

  lista.addEventListener("click", (e) => {
    if (!e.target.classList.contains("eliminar")) return;
    const id = e.target.closest(".tarea").dataset.id;
    tareas = tareas.filter((t) => t.id !== id);
    guardarTareas();
    render();
  });

  filtros.forEach((boton) => {
    boton.addEventListener("click", () => {
      filtroActual = boton.dataset.filtro;
      filtros.forEach((b) => {
        const activo = b === boton;
        b.classList.toggle("activo", activo);
        b.setAttribute("aria-pressed", String(activo));
      });
      render();
    });
  });

  botonLimpiar.addEventListener("click", () => {
    tareas = tareas.filter((t) => !t.completada);
    guardarTareas();
    render();
  });

  render();
})();
