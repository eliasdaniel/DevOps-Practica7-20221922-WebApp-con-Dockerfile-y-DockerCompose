const express = require("express");
const path = require("path");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3000;

// Configuracion de conexion a MySQL (los valores vienen de docker-compose)
const dbConfig = {
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER || "usuario",
    password: process.env.DB_PASSWORD || "usuario123",
    database: process.env.DB_NAME || "hola_db",
};

// Servir los archivos estaticos (HTML, CSS, JS) de la carpeta public
app.use(express.static(path.join(__dirname, "public")));

// Endpoint que prueba la conexion a la base de datos MySQL
app.get("/api/status", async (req, res) => {
    try {
        const conexion = await mysql.createConnection(dbConfig);
        const [rows] = await conexion.query("SELECT * FROM cubos");
        await conexion.end();
        res.json({
            conectado: true,
            mensaje: "Conexion exitosa a MySQL",
            cubos: rows,
        });
    } catch (error) {
        res.json({
            conectado: false,
            mensaje: "Error de conexion: " + error.message,
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});