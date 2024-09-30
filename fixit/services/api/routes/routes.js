const express = require('express');
const {create_register,obtener} = require('../controller/register')

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    routes.post('/register', create_register);
    routes.get('/mensaje', obtener);

    return routes;
}

module.exports = rutas;