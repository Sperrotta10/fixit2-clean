const express = require('express');
const {create_register} = require('../controller/register');
const {create_login, validarToken} = require('../controller/login');
const {create_register_tech} = require('../controller/register_tech');

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    // api para registrar Usuarios y Tecnicos
    routes.post('/register', create_register);
    routes.post('/register_tech', create_register_tech);

    // apis para logear y validar Usuarios y Tecnicos
    routes.post('/login', create_login);
    routes.post('/validate-token', validarToken);

    return routes;
}

module.exports = rutas;