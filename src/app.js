const express=require('express'),path=require('path'),r=require('./routes/rotas'),err=require('./middlewares/erros');
const app=express();app.use(express.json());app.use(express.static(path.join(__dirname,'..','public')));app.use('/api',r);app.use((req,res)=>res.status(404).json({message:'Rota não encontrada.'}));app.use(err);module.exports=app;

