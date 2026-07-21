const ValidadorCpf=require('../validators/ValidadorCpf'),Cidadao=require('../domain/cidadao'),{ErroValidacao,ErroConflito}=require('../errors/AppError')
class ServicoCidadao{constructor(repo){this.r=repo}
  async registrar({nomeCompleto,cpf}){this.#vNome(nomeCompleto);this.#vCpfPresente(cpf);const cpfL=ValidadorCpf.limpar(cpf);if(!ValidadorCpf.ehValido(cpfL))throw new ErroValidacao('CPF inválido. Verifique o número informado.');if(await this.r.buscarPorCpf(cpfL))throw new ErroConflito('Já existe um cidadão cadastrado com este CPF.');const criado=await this.r.criar({nomeCompleto:nomeCompleto.trim(),cpf:cpfL});return new Cidadao(criado)}
  async pesquisar(q){if(!q||!q.trim())throw new ErroValidacao('Informe um nome ou CPF para pesquisar.');const res=await this.r.buscarPorNomeOuCpf(q.trim());return res.map(r=>new Cidadao(r))}
  #vNome(n){if(!n||!n.trim())throw new ErroValidacao('O nome completo é obrigatório.');if(n.trim().length<3)throw new ErroValidacao('O nome completo deve ter ao menos 3 caracteres.')}
  #vCpfPresente(c){if(!c||!String(c).trim())throw new ErroValidacao('O CPF é obrigatório.')}
}
module.exports=ServicoCidadao;
