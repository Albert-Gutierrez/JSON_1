const boton = document.getElementById("boton");

boton.addEventListener("click", () => {

    //1. usamos FETCH para pedir el archivo perfil.json
    fetch("perfil.json")

        //2.  cuando el archivo llega, lo convertimos a un objeto .response.json()
        .then(response => response.json())

        //3. cuando los datos estan listos, ejecutamos el siguiente bloque
        .then(data => {
            console.log("llegaron los datos con exito");

            //4. mostramos la informacion de JSON en consola
            console.log("nombre:", data.nombre);
            console.log("edad:", data.edad);
            console.log("profesion:", data.profesion);

            //5. podemos incluso usarlos para mostrar unmensaje personalizado
            console.log(`hola ${data.nombre}, !Bienvenida al sistema¡`);

        })

        //si algo sale mal (por ejemplo, no existe el archivo), mostramos el error
        .catch(error => {
            console.error("Error al cargar el JSON:", error)
        });

});