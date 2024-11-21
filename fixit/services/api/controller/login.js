const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {establecer_conexion} = require('../../server/conexion');
const path = require('path');

require('dotenv').config({ path: require('path').resolve(__dirname, '../../../.env') }); // Carga las variables de entorno
const secret = process.env.JWT_SECRET; // Obtiene la clave secreta desde las variables de entorno


const create_login = async (req,res) => {

    try{

        const {email,password} = req.body;

        // establecer conexion con la base de datos
        const connetion = await establecer_conexion();

        // buscamos por el email de usuario para asi obtener su password
        const [user] = await connetion.query("SELECT * FROM register WHERE email = ?;", [email])

        if(user.length > 0){

            // comparamos las password para ver si coinciden
            const result = await bcryptjs.compare(password, user[0].password);

            if(result){

                // generamos un token
                const token = jwt.sign({ user_email: user[0].email }, secret, { expiresIn: '1h' });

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


const obtener_datos = async (req, res) => {
    const consulta = 'SELECT * FROM register';
    const connetion = await establecer_conexion();

    const response = await connetion.query(consulta);
    res.json(response);
};


module.exports = {create_login, obtener_datos, validarToken};