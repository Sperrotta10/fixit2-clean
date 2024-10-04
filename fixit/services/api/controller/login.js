const bcryptjs = require('bcryptjs')
const get_connetion = require('../../server/conexion')
const fs = require('fs');
const path = require('path');

// Utiliza path.resolve para construir una ruta absoluta
const filePath = path.resolve(__dirname, '../../test/bd/registros.json');


require('dotenv').config(); // Carga las variables de entorno
const secret = process.env.JWT_SECRET; // Obtiene la clave secreta desde las variables de entorno


const create_login = async (req,res) => {

    try{

        const {email,password} = req.body;

        // Leer los usuarios existentes desde el archivo
        const users = readUsersFromFile();

        const revisar_usuario = users.find(user => user.email === email)

        // mostramos un mensaje si hay un error en el login
        if(!revisar_usuario){
            return res.status(400).json({error : "Error al hacer login"});
        }

        // si el login es correcto
        const login_correcto = await bcryptjs.compare(password, revisar_usuario.hash);
        console.log(login_correcto);

        /* base de datos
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
                return res.status(400).json({error : "Error al iniciar seccion"});
            }

        } else {

            return res.status(404).json({error : "Usuario no encontrado"})
        }
        */

    } catch(error) {

        return res.status(500).json({error : "Ha ocurrido un error", error})
    }
}

// Función para leer usuarios desde el archivo JSON
const readUsersFromFile = () => {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        // Si no existe el archivo o está vacío, retornamos un array vacío
        return [];
    }
};


module.exports = {create_login};