function guardarTareas() {
	localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
    const tareasGuardadas = localStorage.getItem("tareas");

    if (tareasGuardadas) {
        return JSON.parse(tareasGuardadas);
    } else {
        return [];
    }
}

