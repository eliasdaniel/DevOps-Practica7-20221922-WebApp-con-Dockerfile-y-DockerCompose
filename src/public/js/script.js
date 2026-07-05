// Consultar el estado de la conexion a la base de datos MySQL
async function comprobarConexion() {
    const estado = document.getElementById("estado-db");

    try {
        const respuesta = await fetch("/api/status");
        const datos = await respuesta.json();

        if (datos.conectado) {
            estado.textContent = "Conexion exitosa a MySQL (version " + datos.version + ")";
            estado.className = "estado estado--ok";
        } else {
            estado.textContent = datos.mensaje;
            estado.className = "estado estado--error";
        }
    } catch (error) {
        estado.textContent = "No se pudo contactar al servidor: " + error.message;
        estado.className = "estado estado--error";
    }
}

// Ejecutar al cargar la pagina
comprobarConexion();