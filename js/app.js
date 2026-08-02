const form = document.getElementById("formTareas");
const input = document.getElementById("tareaInput");
const lista = document.getElementById("listaTareas");

tareas = cargarTareas();

function mostrarTarea(texto, completada) {
    const nuevaTarea = document.createElement("li");
    const botonElim = document.createElement("button");

    nuevaTarea.textContent = texto;
    botonElim.textContent = "Eliminar";

    if (completada) {
        nuevaTarea.classList.add("completada");
    }

    nuevaTarea.addEventListener("click", () => {
        nuevaTarea.classList.toggle("completada");
        completarTareas(texto);
        guardarTareas();
    });

    botonElim.addEventListener("click", (event) => {
        event.stopPropagation();

        nuevaTarea.remove();
        eliminarTareas(texto);
        guardarTareas();
    });

    nuevaTarea.appendChild(botonElim);
    lista.appendChild(nuevaTarea);
}

tareas.forEach((tarea) => {
    mostrarTarea(tarea.texto);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const inputUser = input.value.trim();

    if (inputUser === "") {
        return;
    }

    agregarTareas(inputUser);
    guardarTareas();
    mostrarTarea(inputUser);

    input.value = "";
});