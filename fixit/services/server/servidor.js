const express = require('express');
const rutas = require('../api/routes/routes');

const app = express();

app.use(express.json());

app.use('/', rutas()); // definimos las rutas

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})