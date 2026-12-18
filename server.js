const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/', (req, res) => {
  res.json(_.pick({ status: 'ok', servicio: 'snyk-dockerfile-test' }, ['status', 'servicio']));
});

app.listen(3000, () => console.log('Escuchando en el puerto 3000'));
