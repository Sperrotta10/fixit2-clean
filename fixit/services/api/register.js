const app = require('../server/servidor')
const bcrypt = require('bcrypt')
const connetion = require('../server/conexion')


app.post('/register', async function(req,res) {

    try{

        const {username, email, password} = req.body;

        // encriptamos la password con el hash
        const hash = await bcrypt.hash(password, 10,)

        // guardamos en la base de datos
        const resultado = await connetion.query('INSERT INTO nombre_de_la_tabla (nombre,correo,password) VALUES (?,?,?)', [username,email,hash])

        // indicamos el status de la respuesta
        res.status(201).json({message : 'Usuario registrado correctamente'});

    } catch {
        // indicamos el status del error
        res.status(500).json({error : 'Error en la encriptacion'});
    }

})