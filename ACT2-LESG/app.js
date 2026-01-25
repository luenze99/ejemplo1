//CLASES ---------------------------------------------------------------------------------------------------------------------------------
class Tarea{ //Crear un tarea
    constructor(nombre){
        this.nombre = nombre;
        this.completa = false;
    }
}
class GestorDeTareas{ //Almacen de las tareas
    constructor(){
        this.tareas = [];
    }
}

//VARIABLES ------------------------------------------------------------------------------------------------------------------------------
let gestor = new GestorDeTareas();
let editar = null;
//Referencias al html
let input = document.getElementById("nuevaTarea");
let agregar = document.getElementById("agregar");
let lista = document.getElementById("lista");

//LOGICA ---------------------------------------------------------------------------------------------------------------------------------
agregar.addEventListener("click", function(){ //Agregar o guardar cambios
    let nombreTarea = input.value;
    if (nombreTarea == ""){
        alert("Introduce una tarea, no debe estar vacio");
        return;
    }
    if (editar == null){
        let nuevaTarea = new Tarea(nombreTarea);
        gestor.tareas.push(nuevaTarea);
    }else{
        gestor.tareas[editar].nombre = nombreTarea;
        editar = null;
        agregar.textContent = "Agregar Tarea";
    }
    input.value = "";
    vistaLista();
});

//FUNCIONES ------------------------------------------------------------------------------------------------------------------------------
function vistaLista(){ //Actualizar la vista de la lista
    lista.innerHTML = "";
    gestor.tareas.forEach(function(tarea, indice){
        let li = document.createElement("li");
        li.innerHTML = `${tarea.nombre} 
            <button onclick="edicion(${indice})">Editar</button>
            <button onclick="eliminarTarea(${indice})">Eliminar</button>`;
        lista.appendChild(li);
    });
}

function eliminarTarea(indiceABorrar){ //Eliminar tarea
    let listaNueva = [];
    for (let i = 0; i < gestor.tareas.length; i++) {
        if (i != indiceABorrar) {
            listaNueva.push(gestor.tareas[i]);
        }
    }
    gestor.tareas = listaNueva;
    vistaLista();
}

function edicion(indice) { //Editar tarea
    input.value = gestor.tareas[indice].nombre;
    editar = indice;
    agregar.textContent = "Guardar Cambios";
}