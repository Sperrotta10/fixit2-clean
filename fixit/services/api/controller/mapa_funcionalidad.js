app.get('/tecnicos/por-zona/:zona', async (req, res) => {
    const zona = req.params.zona;
    try {
        const [rows] = await connection.query(
            'SELECT nombre, especializaciones AS descripcion FROM Tecnicos t JOIN Usuarios u ON t.id_usuario = u.id_usuario WHERE t.Zona = ?',
            [zona]
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener técnicos por zona' });
    }
});
