const mysql = require('mysql2/promise');


/*

- BASE DE DATOS

- Hay que hacer la base de datos
- para conocer el port
- la password
- database

*/

const config = {
    host : "localhost",
    user : 'root',
    port : '',
    password: '',
    database : ''
}

const establecer_conexion = async () => {

    try{

        // creamos la conexion a la base de datos
        const connetion = await mysql.createConnection(config);
        console.log("Conectado a la base de datos");
        return connetion;

    } catch(error) {

        // capturamos el error de la conexion
        console.error("Error al conectarse a la base de datos", error)
        throw error; 
    }
}

module.exports = {establecer_conexion};