const express = require('express');
const {create_register, obtener_usuarios} = require('../controller/register');
const {create_login, validarToken, decodificarToken} = require('../controller/login');
const {create_register_tech, obtener_tecnicos} = require('../controller/register_tech');

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    // api para registrar Usuarios y Tecnicos
    routes.post('/register', create_register);
    routes.post('/register_tech', create_register_tech);

    // apis para logear y validar Usuarios y Tecnicos
    routes.post('/login', create_login);
    routes.post('/validate-token', validarToken);

    routes.get('/obtener_tecnicos', obtener_tecnicos);
    routes.get('/obtener_usuarios', obtener_usuarios);

    routes.post('/decodificarToken', decodificarToken);

    return routes;
}

module.exports = rutas;