const ValidadorCpf = require('../src/validators/ValidadorCpf');

describe('ValidadorCpf', () => {
  describe('ehValido', () => {
    test('aceita um CPF válido formatado', () => {
      expect(ValidadorCpf.ehValido('529.982.247-25')).toBe(true);
    });

    test('aceita um CPF válido apenas com dígitos', () => {
      expect(ValidadorCpf.ehValido('52998224725')).toBe(true);
    });

    test('rejeita CPF com dígitos verificadores incorretos', () => {
      expect(ValidadorCpf.ehValido('529.982.247-26')).toBe(false);
    });

    test('rejeita CPF com todos os dígitos iguais', () => {
      expect(ValidadorCpf.ehValido('111.111.111-11')).toBe(false);
      expect(ValidadorCpf.ehValido('00000000000')).toBe(false);
    });

    test('rejeita CPF com quantidade de dígitos incorreta', () => {
      expect(ValidadorCpf.ehValido('123456789')).toBe(false);
      expect(ValidadorCpf.ehValido('123456789012')).toBe(false);
    });

    test('rejeita valores vazios, nulos ou indefinidos', () => {
      expect(ValidadorCpf.ehValido('')).toBe(false);
      expect(ValidadorCpf.ehValido(null)).toBe(false);
      expect(ValidadorCpf.ehValido(undefined)).toBe(false);
    });
  });

  describe('formatar', () => {
    test('formata um CPF limpo no padrão 000.000.000-00', () => {
      expect(ValidadorCpf.formatar('52998224725')).toBe('529.982.247-25');
    });

    test('mantém o valor original se não tiver 11 dígitos', () => {
      expect(ValidadorCpf.formatar('123')).toBe('123');
    });
  });

  describe('limpar', () => {
    test('remove pontuação e mantém apenas dígitos', () => {
      expect(ValidadorCpf.limpar('529.982.247-25')).toBe('52998224725');
    });
  });
});
