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


module.exports = {create_login};