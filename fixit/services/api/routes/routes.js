const express = require('express');
const {create_register,obtener} = require('../controller/register')
const {create_login} = require('../controller/login')

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    routes.post('/register', create_register);
    routes.get('/mensaje', obtener);
    routes.post('/login', create_login);

    return routes;
}

module.exports = rutas;