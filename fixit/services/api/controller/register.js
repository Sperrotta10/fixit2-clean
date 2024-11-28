const bcryptjs = require('bcryptjs')
const {establecer_conexion} = require('../../server/conexion')

const create_register = async (req,res) => {

    try{
        console.log(req.body);
        const {nombre, apellido, email, password, telefono} = req.body;

        // conexion a la base de datos
        const connetion = await establecer_conexion();

        const [user] = await connetion.query("SELECT * FROM Usuarios WHERE email = ?;", [email])

        if(user.length > 0) return res.status(400).json({message : "Este email ya esta registrado"});

        // encriptamos la password con el hash
        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(password, salt);

        // guardamos en la base de datos

        try {

            const resultado = await connetion.query('INSERT INTO Usuarios (nombre,apellido,email,password,telefono,direccion,rol) VALUES (?,?,?,?,?,?,?)', [nombre, apellido, email, hash, telefono, "Valencia", "usuario"])
        

            // indicamos el status de la respuesta
            return res.status(201).json({message : 'Usuario registrado correctamente'});
            
        } catch (error) {
            console.error("Error al guardar usuario", error);
        }

    } catch(err) {
        // indicamos el status del error
        console.error(err);
        return res.status(500).json({error : 'Error al Registrarse'});
    }

}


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
      res.status(500).send('Error al obtener los usuarios');
    }
};
  


module.exports = {
    create_register, obtener_usuarios
};