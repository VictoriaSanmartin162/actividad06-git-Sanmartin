const express = require('express'); const app = express(); app.get('/', (req, res) => res.send('Hola desde Backend')); app.listen(3000);
