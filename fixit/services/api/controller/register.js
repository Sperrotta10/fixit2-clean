const bcryptjs = require('bcryptjs')
const get_connetion = require('../../server/conexion')
const fs = require('fs');
const path = require('path');

// Utiliza path.resolve para construir una ruta absoluta
const filePath = path.resolve(__dirname, '../../test/bd/registros.json');

/*

- BASE DE DATOS

- Hay que hacer la tablas de MySql
- para saber el nombre de la tabla
- para saber los nombres de la atributos
- esto es solo una referencia, despues se ajusta a lo que se tenga establecido en la base de datos

*/

const create_register = async (req,res) => {

    try{
        console.log(req.body);
        const {nombre, email, password} = req.body;

        // encriptamos la password con el hash
        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(password, salt);
        console.log("Hola")

        // Leer los usuarios existentes desde el archivo
        const users = readUsersFromFile();

        // Verificar si el usuario ya está registrado (por el email)
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).send('Este email ya está registrado');
        }

        // Crear un nuevo usuario
        const newUser = { nombre, email, hash };

        // Agregar el nuevo usuario a la lista
        users.push(newUser);

        // Escribir la lista actualizada en el archivo JSON
        writeUsersToFile(users);

        /*
        // conexion a la base de datos
        const connetion = await get_connetion();

        // guardamos en la base de datos
        const resultado = await connetion.query('INSERT INTO nombre_de_la_tabla (nombre,email,password) VALUES (?,?,?)', [nombre,email,hash])
        */

        // indicamos el status de la respuesta
        return res.status(201).json({message : 'Usuario registrado correctamente'});

    } catch(err) {
        // indicamos el status del error
        console.error(err);
        return res.status(500).json({error : 'Error al Registrarse'});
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

// Función para escribir usuarios en el archivo JSON
const writeUsersToFile = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf8');
};

const obtener = (req,res) => {
    res.send("Hola como estas");
};


module.exports = {
    create_register,
    obtener
};