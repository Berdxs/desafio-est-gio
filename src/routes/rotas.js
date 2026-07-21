const{Router}=require('express'),RepositorioCidadaos=require('../repositories/dadosCidadaos'),ServicoCidadao=require('../services/ServicoCidadao'),ControladorCidadao=require('../controllers/ControladorCidadao');
const repo=new RepositorioCidadaos(),service=new ServicoCidadao(repo),ctrl=new ControladorCidadao(service),r=Router();
r.post('/citizens',ctrl.criar);r.get('/citizens/search',ctrl.pesquisar);module.exports=r;
