const express = require('express');
const _ = require('lodash');
const { exec } = require('child_process');

const app = express();

app.get('/', (req, res) => {
  res.json(_.pick({ status: 'ok', servicio: 'snyk-dockerfile-test' }, ['status', 'servicio']));
});

// Vulnerable a propósito: el parámetro `host` llega sin validar a un comando de shell.
app.get('/ping', (req, res) => {
  exec(`ping -c 1 ${req.query.host}`, (err, stdout) => {
    res.send(stdout);
  });
});

app.listen(3000, () => console.log('Escuchando en el puerto 3000'));
