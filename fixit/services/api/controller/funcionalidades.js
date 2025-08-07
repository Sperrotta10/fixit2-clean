const bcryptjs = require('bcryptjs');
//const jwt = require('jsonwebtoken');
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


const comparar_password = async (req,res) => {

    try {

        const {email,password} = req.body;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        // buscamos por el email de usuario para asi obtener su password
        const [user] = await connetion.query("SELECT * FROM Usuarios WHERE email = ?;", [email]);

        if(user.length > 0){

            // comparamos las password para ver si coinciden
            const result = await bcryptjs.compare(password, user[0].password);

            if(result){
                res.json({message : "Comparacion realizada con exito!!"});
            } else {
                return res.status(400).json({message : "Error al realizar la comparacion"});
            }
        } else {
            return res.status(404).json({ message: "Usuario no encontrado." });
        }
        
    } catch (error) {
        return res.status(500).json({message : "Ha ocurrido un error", error});
    }
}


const change_password = async (req,res) => {

    try {

        const {email,password} = req.body;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        // Buscar al usuario por el email
        const [user] = await connetion.query('SELECT * FROM Usuarios WHERE email = ?', [email]);

        if(user.length > 0){

            // Cifrar la nueva contraseña
            const hashedPassword = await bcryptjs.hash(password, 10);

            // Actualizar la contraseña en la base de datos

            try {

                await connetion.query('UPDATE Usuarios SET password = ? WHERE email = ?', [hashedPassword, email]);

                // Devolver una respuesta exitosa
                res.json({ message: 'Contraseña actualizada con éxito' });
                
            } catch (error) {
                console.error(error);
                return res.status(404).json({ message: "Error al actualizar Contraseña." });
            }
            

        } else {    
            return res.status(404).json({ message: "Usuario no encontrado." });
        }

        
    } catch (error) {
        return res.status(500).json({message : "Ha ocurrido un error", error});
    }
}


const updateProfile = async (req, res) => {
  
    try {

        const {email, modifications} = req.body;
    
  
        if (!email || Object.keys(modifications).length === 0) {
        return res.status(400).json({ message: "No hay datos para actualizar o falta el email." });
        }
    
        // Generar la consulta dinámicamente
        const fields = Object.keys(modifications).map((key) => `${key} = ?`).join(", ");
        const values = Object.values(modifications);
    
        const query = `UPDATE Usuarios SET ${fields} WHERE email = ?`;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        await connetion.query(query, [...values, email]);
        res.json({ message: "Perfil actualizado con éxito." });

    } catch (error) {

        console.error("Error al actualizar el perfil:", error);
        res.status(500).json({ message: "Error al actualizar el perfil.", error });
    }
};

const create_service_request = async (req, res) => {
    try {
        const {
            id_usuario,
            id_tecnico,
            tipo_servicio,
            tipo_aparato,
            descripcion_problema,
            fecha_solicitud,
            hora_servicio,
            calificaciones, // Campo de calificaciones
        } = req.body;

        // Validar datos requeridos
        if (!id_usuario || !tipo_servicio || !tipo_aparato || !descripcion_problema || !fecha_solicitud || !hora_servicio || !calificaciones) {
            return res.status(400).json({ message: "Todos los campos obligatorios deben ser completados" });
        }

        // Establecer conexión con la base de datos
        const connetion = await establecer_conexion();

        try {
            // Insertar la solicitud en la tabla, ahora incluyendo el campo 'calificaciones'
            const result = await connetion.query(
                `INSERT INTO SolicitudesServicio (
                    id_usuario, 
                    id_tecnico, 
                    tipo_servicio, 
                    tipo_aparato, 
                    descripcion_problema, 
                    fecha_solicitud, 
                    estado_servicio, 
                    hora_servicio, 
                    estatus_servicio,
                    calificaciones
                ) VALUES (?, ?, ?, ?, ?, ?, 'pendiente', ?, 'abierto', ?)`,
                [
                    id_usuario,
                    id_tecnico || null, // id_tecnico puede ser null si no está asignado aún
                    tipo_servicio,
                    tipo_aparato,
                    descripcion_problema,
                    fecha_solicitud,
                    hora_servicio,
                    calificaciones, // Aquí se pasa calificaciones
                ]
            );

            // Obtener el ID de la solicitud recién creada
            const id_request = result[0].insertId;

            // Respuesta exitosa
            return res.status(201).json({
                message: "Solicitud de servicio registrada correctamente",
                id_request,
            });
        } catch (error) {
            console.error("Error al registrar la solicitud de servicio", error);
            return res.status(500).json({ error: "Error al registrar la solicitud de servicio" });
        }
    } catch (err) {
        // Manejo de errores generales
        console.error(err);
        return res.status(500).json({ error: "Error al procesar la solicitud" });
    }
};


  


module.exports = {
    obtener_tecnicos, obtener_usuarios, obtener_info_perfil, comparar_password, change_password, updateProfile,create_service_request
};