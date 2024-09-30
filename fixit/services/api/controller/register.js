const bcrypt = require('bcrypt')
const get_connetion = require('../../server/conexion')


/*

- BASE DE DATOS

- Hay que hacer la tablas de MySql
- para saber el nombre de la tabla
- para saber los nombres de la atributos
- esto es solo una referencia, despues se ajusta a lo que se tenga establecido en la base de datos

*/

const create_register = async (req,res) => {

    try{

        const {username, email, password} = req.body;

        // encriptamos la password con el hash
        const hash = await bcrypt.hash(password, 10,)

        // conexion a la base de datos
        const connetion = await get_connetion();

        // guardamos en la base de datos
        const resultado = await connetion.query('INSERT INTO nombre_de_la_tabla (nombre,correo,password) VALUES (?,?,?)', [username,email,hash])

        // indicamos el status de la respuesta
        res.status(201).json({message : 'Usuario registrado correctamente'});

    } catch {
        // indicamos el status del error
        res.status(500).json({error : 'Error en la encriptacion'});
    }

}

const obtener = (req,res) => {
    res.send("Hola como estas");
};


module.exports = {
    create_register,
    obtener
};