const bcryptjs = require('bcryptjs')
const {establecer_conexion} = require('../../server/conexion')

const create_register = async (req,res) => {

    try{
        console.log(req.body);
        const {nombre, email, telefono, password} = req.body;

        // conexion a la base de datos
        const connetion = await establecer_conexion();

        const [user] = await connetion.query("SELECT * FROM register WHERE email = ?;", [email])

        if(user.length > 0) return res.status(400).json({message : "Este email ya esta registrado"});

        // encriptamos la password con el hash
        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(password, salt);

        // guardamos en la base de datos

        try {

            const resultado = await connetion.query('INSERT INTO register (nombre,email,telefono,password) VALUES (?,?,?,?)', [nombre,email,telefono,hash])
        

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

const obtener = (req,res) => {
    res.send("Hola como estas");
};

module.exports = {
    create_register,
    obtener
};