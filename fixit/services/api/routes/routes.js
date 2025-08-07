const express = require('express');
const {create_register} = require('../controller/register');
const {create_login, validarToken, decodificarToken} = require('../controller/login');
const {create_register_tech} = require('../controller/register_tech');
const {obtener_tecnicos, obtener_usuarios, obtener_info_perfil, comparar_password, change_password, updateProfile,create_service_request} = require('../controller/funcionalidades');
const {tecnicos_zone} = require('../controller/mapa_funcionalidad')

const rutas = () => {

    // creamos el enrutador
    const routes = express.Router();

    // api para registrar Usuarios y Tecnicos
    routes.post('/register', create_register);
    routes.post('/register_tech', create_register_tech);

    // apis para logear y validar Usuarios y Tecnicos
    routes.post('/login', create_login);
    routes.post('/validate-token', validarToken);
    routes.post('/decodificarToken', decodificarToken);

    // funcionalidades de la app
    routes.get('/obtener_tecnicos', obtener_tecnicos);
    routes.get('/obtener_usuarios', obtener_usuarios);
    routes.post('/obtener_info_perfil', obtener_info_perfil);
    routes.post('/comparar_password', comparar_password);
    routes.post('/change_password', change_password);
    routes.post('/updateProfile', updateProfile);

    // funcionalidades para realizar solicitud de servicio
    routes.post('/solicitudes', create_service_request);
    
    // mapa de tecnicos
    routes.get('/tecnicos/por-zona/:zona', tecnicos_zone);

    return routes;
}

module.exports = rutas;