const form = document.getElementById("formTareas");
const input = document.getElementById("tareaInput");
const lista = document.getElementById("listaTareas");
tareas = cargarTareas();


form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputUser = input.value.trim();
    if (inputUser === "") {
        return;
    }
    
    agregarTareas(inputUser);
    guardarTareas();
    console.log(localStorage.getItem("tareas"));
    

    const nuevaTarea = document.createElement("li");
    const botonElim = document.createElement("button");
    nuevaTarea.textContent = inputUser;
    botonElim.textContent = "Eliminar";

    botonElim.addEventListener("click", () =>{
        nuevaTarea.remove();
        eliminarTareas(inputUser);
        guardarTareas();
    })
    
    lista.appendChild(nuevaTarea);
    nuevaTarea.appendChild(botonElim);

    input.value = "";

})