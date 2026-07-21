// Ponto de entrada usado pela Vercel (Serverless Function).
// A Vercel invoca este arquivo para qualquer rota /api/*, conforme
// configurado em vercel.json. O app Express é reaproveitado tanto
// aqui quanto na execução local via server.js.
require('dotenv').config();
const aplicacao = require('../src/app');

module.exports = aplicacao;
