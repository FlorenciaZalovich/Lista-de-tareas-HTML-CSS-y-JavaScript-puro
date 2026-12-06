# Lista de tareas

Aplicación web sencilla para anotar, completar, filtrar y eliminar tareas. Se hizo con HTML, CSS y JavaScript puro, sin frameworks ni dependencias.

## Demo

Abrí `index.html` en el navegador, o publicá la carpeta con GitHub Pages.

## Funcionalidades

- Agregar tareas (con validación de texto vacío).
- Marcar tareas como completadas.
- Filtrar entre todas, pendientes y completadas.
- Eliminar tareas individualmente o borrar todas las completadas.
- Las tareas se guardan en `localStorage`, así que siguen ahí al recargar la página.
- Diseño responsive y modo oscuro según la preferencia del sistema.
- Accesible con teclado, con etiquetas `aria` y mensajes de estado.

## Tecnologías

- HTML5 semántico
- CSS con variables personalizadas y `prefers-color-scheme`
- JavaScript (ES2020+): manipulación del DOM, eventos delegados, `localStorage` y `crypto.randomUUID`

## Estructura

```
lista-de-tareas/
├── index.html   # Estructura de la página
├── style.css    # Estilos, modo oscuro y responsive
├── script.js    # Lógica de la aplicación
└── README.md
```

## Cómo ejecutarlo

1. Clonar el repositorio: `git clone https://github.com/FlorenciaZalovich/Lista-de-tareas-HTML-CSS-y-JavaScript-puro.git`
2. Abrir `index.html` en el navegador. No hace falta instalar nada.

## Decisiones técnicas

- **Sin frameworks:** para entender bien el DOM y los eventos antes de usar una librería.
- **Delegación de eventos:** un solo listener en la lista para checkboxes y botones de eliminar, en lugar de uno por cada tarea.
- **`textContent` en lugar de `innerHTML`:** evita inyección de HTML si el usuario escribe etiquetas.
- **Estado centralizado:** el array `tareas` es la fuente de verdad, y `render()` vuelve a dibujar la vista cada vez que cambia.

## Próximas mejoras

- Editar el texto de una tarea con doble clic.
- Ordenar por fecha de creación.
- Tests unitarios de la lógica de filtrado.

## Autora

Florencia Zalovich · [GitHub](https://github.com/FlorenciaZalovich)
