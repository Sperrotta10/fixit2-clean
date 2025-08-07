const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {establecer_conexion} = require('../../server/conexion');
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') }); // Carga las variables de entorno
const secret = process.env.JWT_SECRET; // Obtiene la clave secreta desde las variables de entorno


const create_login = async (req,res) => {

    try{

        const {email,password, login_type} = req.body;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        // buscamos por el email de usuario para asi obtener su password
        const [user] = await connetion.query("SELECT * FROM Usuarios WHERE email = ?;", [email])

        if(user.length > 0){

            // Si estamos haciendo login de tipo 'usuario', verificar si el rol es 'usuario'
            if (login_type === 'usuario' && user[0].rol !== 'usuario') {
                return res.status(400).json({ message: "No puedes iniciar sesión como usuario, tu rol es técnico." });
            }
            // Si estamos haciendo login de tipo 'tecnico', verificar si el rol es 'tecnico'
            if (login_type === 'tecnico' && user[0].rol !== 'tecnico') {
                return res.status(400).json({ message: "No puedes iniciar sesión como técnico, tu rol es usuario." });
            }

            // comparamos las password para ver si coinciden
            const result = await bcryptjs.compare(password, user[0].password);

            if(result){

                // generamos un token
                const token = jwt.sign({user_id : user[0].id_usuario, user_email: user[0].email, rol : user[0].rol }, secret, { expiresIn: '1h' });

                res.json({message : "Inicio de seccion exitoso!!", token})
            } else {
                return res.status(400).json({message : "Error al Iniciar Seccion"});
            }

        } else {

            return res.status(404).json({message : "Error al Iniciar Seccion"})
        }


    } catch(error) {

        return res.status(500).json({message : "Ha ocurrido un error", error})
    }
}


const validarToken = (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        console.error("Header Authorization no proporcionado");
        return res.status(401).json({ message: "Token no proporcionado" });
    }

    const token = authHeader.split(' ')[1]; // Obtener el token del header
    console.log("Token recibido en el servidor:", token);

    try {
        const decoded = jwt.verify(token, secret); // Validar el token
        console.log("Token válido. Decodificado:", decoded);
        res.status(200).json({ message: "Token válido", user: decoded });
    } catch (error) {
        console.error("Error al validar el token:", error.message);
        if (error.name === "TokenExpiredError") {
            console.error("El token ha expirado.");
        } else if (error.name === "JsonWebTokenError") {
            console.error("Token inválido.");
        }
        res.status(401).json({ message: error.message });
    }
};


const decodificarToken = (req, res) => {

    const token = req.body.token;

    // Verificar si el token está presente
    if (!token) {
        return res.status(400).json({ error: 'No se recibió ningún token' });
    }


    try {
        // Decodificar el token sin verificar la firma
        const decoded = jwt.decode(token);

        // Verificamos si existe la propiedad 'rol y user_id' en el payload decodificado
        if (decoded && decoded.rol && decoded.user_id && decoded.user_email) {
            // Solo enviamos el rol
            res.json({ rol: decoded.rol, user_id : decoded.user_id, user_email : decoded.user_email });
        } else {
            return res.status(400).json({ error: 'Rol no encontrado en el token' });
        }
        
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: 'Error al decodificar el token' });
    }

}

module.exports = {create_login, validarToken, decodificarToken};