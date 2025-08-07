const express = require('express');
const rutas = require('../api/routes/routes');

const app = express();

// Middleware nativo de Express para formularios URL-encoded y JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', rutas()); // definimos las rutas

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})