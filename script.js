capturatexto = document.getElementById("task-input");
botonAgregar = document.getElementById("add-task-btn");
listaTareas = document.getElementById("task-list");

botonAgregar.addEventListener("click", function() {
    const textoTarea = capturatexto.value.trim();
    if (textoTarea !== "") {
        const nuevaTarea = document.createElement("li");
        nuevaTarea.textContent = textoTarea;
        listaTareas.appendChild(nuevaTarea);
        capturatexto.value = "";
    }
});

capturatexto.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        botonAgregar.click();
    }
});

listaTareas.addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("completada");
    }
});

