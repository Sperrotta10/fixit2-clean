const mysql = require('mysql2/promise');

const config = {
    host : "localhost",
    user : 'root',
    port : '',
    password: '',
    database : ''
}

const connetion = await mysql.createConnection(config);

module.exports = connetion;