const bcryptjs = require('bcryptjs')
const {establecer_conexion} = require('../../server/conexion')

const create_register_tech = async (req,res) => {

    try{
        const {nombre,
            apellido,
            email,
            password,
            telefono,
            direccion,
            especializaciones,
            certificaciones,
            years_exp,
            categorias,
            empresa,
            cargo,
            descripcion,
            fecha_inicio,
            fecha_fin} = req.body;

        // conexion a la base de datos
        const connetion = await establecer_conexion();

        const [user] = await connetion.query("SELECT * FROM Usuarios WHERE email = ?;", [email])

        if(user.length > 0) return res.status(400).json({message : "Este email ya esta registrado"});

        // encriptamos la password con el hash
        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(password, salt);


        try {
            // Guardamos los datos en la tabla de usuarios
            const resultUsuario = await connetion.query('INSERT INTO Usuarios (nombre, apellido, email, password, telefono, direccion, rol) VALUES (?, ?, ?, ?, ?, ?, ?)', 
                [nombre, apellido, email, hash, telefono, direccion, "tecnico"]);
        
            // Asegúrate de acceder correctamente al insertId de resultUsuario
            const id_usuario = resultUsuario[0].insertId;  // Cambia esto para acceder a insertId
        
            console.log("id_usuario:", id_usuario); // Verifica que id_usuario se genera correctamente.
        
            // Guardamos los datos en la tabla de tecnicos
            const resultTecnicos = await connetion.query('INSERT INTO Tecnicos (id_usuario, especializaciones, certificaciones, years_exp) VALUES (?,?,?,?)', 
                [id_usuario, especializaciones, certificaciones, years_exp]);
        
            const id_tecnico = resultTecnicos[0].insertId;  // Cambia esto para acceder a insertId
            console.log("id_tecnico:", id_tecnico); // Verifica que id_tecnico se genera correctamente.
        
            // Guardamos los datos en la tabla de Tecnico Categoria
            for (let index = 0; index < categorias.length; index++) {
                const id_categoria = categorias[index];
                await connetion.query('INSERT INTO TecnicoCategoria (id_tecnico, id_categoria) VALUES (?, ?)', [id_tecnico, id_categoria]);
            }
        
            // Guardamos los datos en la tabla de Experiencia Laboral
            await connetion.query('INSERT INTO ExperienciaLaboral (id_tecnico, empresa, cargo, descripcion, fecha_inicio, fecha_fin) VALUES (?, ?, ?, ?, ?, ?)', 
                [id_tecnico, empresa, cargo, descripcion, fecha_inicio, fecha_fin]);
        
            // Indicamos el status de la respuesta
            return res.status(201).json({ message: 'Usuario registrado correctamente' });
        
        } catch (error) {
            console.error("Error al guardar usuario", error);
            return res.status(500).json({ error: 'Error al Registrarse' });
        }
        
        
        

    } catch(err) {
        // indicamos el status del error
        console.error(err);
        return res.status(500).json({error : 'Error al Registrarse'});
    }

}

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


module.exports = {
    create_register_tech, obtener_tecnicos
};