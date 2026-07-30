let tareas = [];


function agregarTareas(texto) {
    const nuevaTarea = {texto: texto, completada: false};
    tareas.push(nuevaTarea);
};

function eliminarTareas(texto) {
    tareas = tareas.filter((tarea) => {
    return tarea.texto !== texto;
});
};