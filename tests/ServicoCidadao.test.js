const ServicoCidadao = require('../src/services/ServicoCidadao');
const { ErroValidacao, ErroConflito } = require('../src/errors/AppError');

class RepositorioFakoCidadaos {
  constructor() {
    this.citizens = [];
  }

  async criar({ nomeCompleto, cpf }) {
    const cidadao = { id: String(this.citizens.length + 1), nomeCompleto, cpf, criadoEm: new Date() };
    this.citizens.push(cidadao);
    return cidadao;
  }

  async buscarPorCpf(cpf) {
    return this.citizens.find((c) => c.cpf === cpf) || null;
  }

  async buscarPorNomeOuCpf(consulta) {
    const cpfLimpo = consulta.replace(/\D/g, '');
    return this.citizens.filter(
      (c) => c.cpf === cpfLimpo || c.nomeCompleto.toLowerCase().includes(consulta.toLowerCase())
    );
  }
}

const VALID_CPF = '529.982.247-25';

describe('ServicoCidadao', () => {
  let repositorio;
  let servico;

  beforeEach(() => {
    repositorio = new RepositorioFakoCidadaos();
    servico = new ServicoCidadao(repositorio);
  });

  describe('registrar', () => {
    test('cadastra um cidadão com nome e CPF válidos', async () => {
      const cidadao = await servico.registrar({ nomeCompleto: 'Maria da Silva', cpf: VALID_CPF });

      expect(cidadao.nomeCompleto).toBe('Maria da Silva');
      expect(cidadao.cpf).toBe('52998224725');
    });

    test('rejeita CPF inválido', async () => {
      await expect(
        servico.registrar({ nomeCompleto: 'João Souza', cpf: '111.111.111-11' })
      ).rejects.toBeInstanceOf(ErroValidacao);
    });

    test('rejeita nome vazio', async () => {
      await expect(servico.registrar({ nomeCompleto: '  ', cpf: VALID_CPF })).rejects.toBeInstanceOf(
        ErroValidacao
      );
    });

    test('rejeita cadastro duplicado do mesmo CPF', async () => {
      await servico.registrar({ nomeCompleto: 'Maria da Silva', cpf: VALID_CPF });

      await expect(
        servico.registrar({ nomeCompleto: 'Outra Pessoa', cpf: VALID_CPF })
      ).rejects.toBeInstanceOf(ErroConflito);
    });
  });

  describe('pesquisar', () => {
    test('encontra cidadão cadastrado pelo nome', async () => {
      await servico.registrar({ nomeCompleto: 'Maria da Silva', cpf: VALID_CPF });

      const resultados = await servico.pesquisar('Maria');
      expect(resultados).toHaveLength(1);
      expect(resultados[0].nomeCompleto).toBe('Maria da Silva');
    });

    test('encontra cidadão cadastrado pelo CPF', async () => {
      await servico.registrar({ nomeCompleto: 'Maria da Silva', cpf: VALID_CPF });

      const resultados = await servico.pesquisar('529.982.247-25');
      expect(resultados).toHaveLength(1);
    });

    test('retorna lista vazia quando não encontra ninguém', async () => {
      const resultados = await servico.pesquisar('Inexistente');
      expect(resultados).toHaveLength(0);
    });

    test('rejeita pesquisa vazia', async () => {
      await expect(servico.pesquisar('')).rejects.toBeInstanceOf(ErroValidacao);
    });
  });
});
