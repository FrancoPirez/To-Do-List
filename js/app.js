const form = document.getElementById("formTareas");
const input = document.getElementById("tareaInput");
const lista = document.getElementById("listaTareas");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputUser = input.value.trim();
    if (inputUser === "") {
        return;
    }
    
    agregarTareas(inputUser);

    const nuevaTarea = document.createElement("li");
    const botonElim = document.createElement("button");
    nuevaTarea.textContent = inputUser;
    botonElim.textContent = "Eliminar";

    botonElim.addEventListener("click", () =>{
        nuevaTarea.remove();
        eliminarTareas(inputUser);
        console.log(tareas);
        
    });
    
    lista.appendChild(nuevaTarea);
    nuevaTarea.appendChild(botonElim);

    input.value = "";

});