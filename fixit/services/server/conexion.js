require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const mysql = require('mysql2/promise');

const configuracion = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
};

console.log(configuracion);
const establecer_conexion = async () => {

    try{

        // creamos la conexion a la base de datos
        const connetion = await mysql.createConnection(configuracion);
        console.log("Conectado a la base de datos");
        return connetion;

    } catch(error) {

        // capturamos el error de la conexion
        console.error("Error al conectarse a la base de datos", error)
        throw error; 
    }
}

module.exports = {establecer_conexion};