const express = require('express');

app = express();

app.use(express.json());

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})

module.exports = app;