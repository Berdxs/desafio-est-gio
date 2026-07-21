/**
 * Responsável exclusivamente por validar e formatar números de CPF.
 * Implementa o algoritmo oficial dos dois dígitos verificadores.
 */
class ValidadorCpf{static limpar(c){return String(c||'').replace(/\D/g,'')}static #calc(b){let s=0,w=b.length+1;for(const d of b){s+=Number(d)*w;w--}const r=(s*10)%11;return r===10?0:r}static ehValido(c){const l=ValidadorCpf.limpar(c);if(l.length!==11) return false;if(/^(\d)\1{10}$/.test(l)) return false;const base=l.slice(0,9);const d1=ValidadorCpf.#calc(base);const d2=ValidadorCpf.#calc(base+d1);return l===`${base}${d1}${d2}`}static formatar(c){const l=ValidadorCpf.limpar(c);if(l.length!==11) return c;return l.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4')}}
module.exports=ValidadorCpf;
