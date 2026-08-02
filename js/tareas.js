let tareas = [];

function agregarTareas(texto) {
    const nuevaTarea = {texto: texto, completada: false};
    tareas.push(nuevaTarea);
};

function eliminarTareas(texto) {
    tareas = tareas.filter((tarea) => {
    return tarea.texto !== texto;
});

function completarTareas(texto) {
    const tareaEncontrada = tareas.find((tarea) => {
        return tarea.texto === texto;
    });

    if (tareaEncontrada) {
        tareaEncontrada.completada = !tareaEncontrada.completada;
    }
}
};