const ValidadorCpf = require('../validators/ValidadorCpf');

/**
 * Entidade de domínio que representa um cidadão cadastrado.
 * Encapsula a forma de apresentação dos dados (CPF sempre formatado
 * ao sair para o mundo externo).
 */
class Cidadao{constructor({id,nomeCompleto,cpf,criadoEm}){this.id=id;this.nomeCompleto=nomeCompleto;this.cpf=cpf;this.criadoEm=criadoEm}paraJSON(){return{id:this.id,nomeCompleto:this.nomeCompleto,cpf:ValidadorCpf.formatar(this.cpf),criadoEm:this.criadoEm}}}
module.exports=Cidadao;
