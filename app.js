const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

// Estado de la app
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Renderizar tareas
const renderTareas = () => {
    listaTareas.innerHTML = "";
    if (tareas.length === 0) {
        listaTareas.innerHTML = `<li class="empty">No hay tareas. Agrega una 🙌</li>`;
        return;
    }

    tareas.forEach((tarea) => {
        const li = document.createElement("li");
        li.className = tarea.completado ? "tarea completada" : "tarea";

        const textoSpan = document.createElement("span");
        textoSpan.textContent = tarea.texto;
        li.appendChild(textoSpan);

        li.addEventListener("click", () => toggleTarea(tarea.id));

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "eliminar";
        btnEliminar.addEventListener("click", (e) => {
            e.stopPropagation();
            eliminarTarea(tarea.id);
        });

        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
};

// Guardar localstorage
const guardarTareas = () => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
};

// Agregar tarea
const agregarTarea = () => {
    const texto = inputTarea.value.trim();
    if (!texto) return;

    const nuevaTarea = {
        id: Date.now(),
        texto,
        completado: false,
    };

    tareas.push(nuevaTarea);
    guardarTareas();
    renderTareas();
    inputTarea.value = "";
    inputTarea.focus();
};

// Eliminar tarea
const eliminarTarea = (id) => {
    tareas = tareas.filter((tarea) => tarea.id !== id);
    guardarTareas();
    renderTareas();
};

// Alternar completado
const toggleTarea = (id) => {
    tareas = tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completado: !tarea.completado } : tarea
    );
    guardarTareas();
    renderTareas();
};

btnAgregar.addEventListener("click", agregarTarea);
inputTarea.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        agregarTarea();
    }
});

renderTareas();