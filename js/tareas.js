let tareas = [];


function agregarTareas(texto) {
    const nuevaTarea = {texto: texto, completada: false};
    tareas.push(nuevaTarea);
}