const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {establecer_conexion} = require('../../server/conexion');


// Endpoint para obtener la lista de técnicos
const obtener_tecnicos = async (req,res) => {

    // conexion a la base de datos

    try {
        const connetion = await establecer_conexion();

        const response = await connetion.query("SELECT u.id_usuario, u.nombre, u.apellido, t.especializaciones FROM Tecnicos t INNER JOIN Usuarios u ON t.id_usuario = u.id_usuario WHERE u.rol = 'tecnico'");
        res.json(response);
        
    } catch (error) {
        console.error("Error al obtener los tecnicos", error);
        res.status(500).send('Error al obtener los técnicos');
    }

    
};


// Endpoint para obtener la lista de usuarios
const obtener_usuarios = async (req, res) => {
    try {
      // Establecer la conexión con la base de datos
      const connetion = await establecer_conexion();
  
      // Ejecutar la consulta
      const response = await connetion.query("SELECT id_usuario, nombre, apellido FROM Usuarios WHERE rol = 'usuario'");
  
      // Enviar la respuesta con los usuarios
      res.json(response);
    } catch (error) {
      console.error("Error al obtener los usuarios:", error);
      res.status(500).send('Error al obtener la informacion');
    }
};

const obtener_info_perfil = async (req,res) => {

    try {

        const {email} = req.body;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        // buscamos por el email de usuario para asi obtener su password
        const [user] = await connetion.query("SELECT nombre, apellido, email, telefono FROM Usuarios WHERE email = ?;", [email])

        if(user.length > 0){

            // Enviar la respuesta con los usuarios
            res.json(user);

        } else {
            console.log("Error al obtener informacion del perfil")
        }
        
    } catch (error) {
        console.error("Error al obtener la informacion del perfil", error);
        res.status(500).send('Error al obtener la informacion');
    }
}



module.exports = {
    obtener_tecnicos, obtener_usuarios, obtener_info_perfil
};