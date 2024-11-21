const express = require('express');
const {create_register,obtener} = require('../controller/register')
const {create_login, obtener_datos, validarToken} = require('../controller/login')

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    routes.post('/register', create_register);
    routes.get('/mensaje', obtener);
    routes.post('/login', create_login);
    routes.get('/datos', obtener_datos);
    routes.post('/validate-token', validarToken);

    return routes;
}

module.exports = rutas;