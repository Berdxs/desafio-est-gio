/**
 * Camada de apresentação HTTP (Controller).
 * Traduz requisições Express em chamadas ao Service e formata
 * as respostas. Não contém regra de negócio.
 */
class ControladorCidadao{
  constructor(service){this.s=service;this.criar=this.criar.bind(this);this.pesquisar=this.pesquisar.bind(this)}
  async criar(req,res,next){try{const{nomeCompleto,cpf}=req.body??{};const c=await this.s.registrar({nomeCompleto,cpf});return res.status(201).json({message:'Cidadão cadastrado com sucesso!',cidadao:c.paraJSON()})}catch(e){return next(e)}}
  async pesquisar(req,res,next){try{const{q}=req.query;const cs=await this.s.pesquisar(q);if(!cs.length) return res.status(404).json({message:'Cidadão não encontrado'});return res.status(200).json({resultados:cs.map(c=>c.paraJSON())})}catch(e){return next(e)}}
}
module.exports=ControladorCidadao;
