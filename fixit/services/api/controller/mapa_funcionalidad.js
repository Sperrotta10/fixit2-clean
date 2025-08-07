const {establecer_conexion} = require('../../server/conexion');

const tecnicos_zone = async (req, res) => {
    const zona = req.params.zona;
    try {
        const connection = await establecer_conexion();
        const [rows] = await connection.query(
            `SELECT u.nombre, t.especializaciones AS descripcion 
             FROM Tecnicos t 
             JOIN Usuarios u ON t.id_usuario = u.id_usuario 
             WHERE u.rol = 'tecnico'`
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener técnicos por zona' });
    }
};

module.exports = {tecnicos_zone}
