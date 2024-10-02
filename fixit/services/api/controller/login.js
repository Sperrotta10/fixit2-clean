const bcryptjs = require('bcryptjs')
const get_connetion = require('../../server/conexion')

require('dotenv').config(); // Carga las variables de entorno
const secret = process.env.JWT_SECRET; // Obtiene la clave secreta desde las variables de entorno


const create_login = async (req,res) => {

    try{

        const {username,password} = req.body;

        // establecer conexion con la base de datos
        const connetion = await get_connetion();

        // buscamos por el username de usuario para asi obtener su password
        const [user] = await connetion.query("SELECT * FROM nombre_de_la_tabla WHERE username = ?;", [username])

        if(user.length > 0){

            // comparamos las password para ver si coinciden
            const result = await bcryptjs.compare(password, user.password);

            if(result){

                // generamos un token 
                const token = jwt.sign({ userId: user.id }, secret, { expiresIn: '1h' });

                res.json({message : "Inicio de seccion exitoso!!", token})
            } else {
                res.status(400).json({error : "Error al iniciar seccion"});
            }

        } else {

            res.status(404).json({error : "Usuario no encontrado"})
        }

    } catch(error) {

        res.status(500).json({error : "Ha ocurrido un error", error})
    }
}


module.exports = {create_login};