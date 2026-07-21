const{ErroApp}=require('../errors/AppError')
// eslint-disable-next-line no-unused-vars
function tratadorErros(e,req,res,next){if(e instanceof ErroApp) return res.status(e.codigoStatus).json({message:e.message});if(e.code==='P2002') return res.status(409).json({message:'Já existe um cidadão cadastrado com este CPF.'});console.error(e);return res.status(500).json({message:'Erro interno no servidor.'})}
module.exports=tratadorErros;
