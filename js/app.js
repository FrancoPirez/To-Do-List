const form = document.getElementById("formTareas");
const input = document.getElementById("tareaInput");
const lista = document.getElementById("listaTareas");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputUser = input.value.trim();
    
    agregarTareas(inputUser);

    const nuevaTarea = document.createElement("li");
    lista.appendChild(nuevaTarea);
    nuevaTarea.textContent = inputUser;
    lista.appendChild(nuevaTarea);

    input.value = "";
});