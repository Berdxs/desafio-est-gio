class Api {
  constructor(b = '/api') { this.b = b }
  async r(p) {
    const res = await fetch(`${this.b}/citizens`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p),
    })
    const d = await res.json()
    return { ok: res.ok, status: res.status, data: d }
  }
  async s(q) {
    const res = await fetch(`${this.b}/citizens/search?q=${encodeURIComponent(q)}`)
    const d = await res.json()
    return { ok: res.ok, status: res.status, data: d }
  }
}

function m(v) {
  return v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

class Rf {
  constructor({ formEl, apiClient, onCitizenRegistered }) {
    this.f = formEl; this.a = apiClient; this.o = onCitizenRegistered
    this.n = this.f.querySelector('#fullName')
    this.c = this.f.querySelector('#cpf')
    this.ne = this.f.querySelector('#fullName-error')
    this.ce = this.f.querySelector('#cpf-error')
    this.fb = this.f.querySelector('#register-feedback')
    this.btn = this.f.querySelector('button[type="submit"]')
    this.st = document.getElementById('stamp')
    this.stN = document.getElementById('stampName')
    this.stC = document.getElementById('stampCpf')

    this.c.addEventListener('input', (e) => { e.target.value = m(e.target.value) })
    this.f.addEventListener('submit', (e) => this.h(e))
  }
  cE() { this.ne.textContent = ''; this.ce.textContent = ''; this.n.removeAttribute('aria-invalid'); this.c.removeAttribute('aria-invalid'); this.sF('', null) }
  sF(msg, st) { this.fb.textContent = msg; if (st) this.fb.dataset.state = st; else delete this.fb.dataset.state }
  sFE(field, msg) { if (field === 'fullName') { this.ne.textContent = msg; this.n.setAttribute('aria-invalid', 'true') } else { this.ce.textContent = msg; this.c.setAttribute('aria-invalid', 'true') } }
  async h(ev) {
    ev.preventDefault(); this.cE(); this.st.hidden = true
    const name = this.n.value.trim(); const cpf = this.c.value.trim()
    if (!name) { this.sFE('fullName', 'Informe o nome completo.'); return }
    if (!cpf) { this.sFE('cpf', 'Informe o CPF.'); return }
    this.btn.disabled = true; this.sF('Validando e registrando…', 'loading')
    try {
      const { ok, data } = await this.a.r({ nomeCompleto: name, cpf })
      if (!ok) { this.sF(data.message || 'Não foi possível concluir o cadastro.', 'error'); if (/cpf/i.test(data.message||'')) this.sFE('cpf', data.message); return }
      this.sF('', null); this.rv(data.cidadao); this.f.reset(); this.o?.()
    } catch (err) { this.sF('Erro de conexão com o servidor. Tente novamente.', 'error') } finally { this.btn.disabled = false }
  }
  rv(c) { this.stN.textContent = c.nomeCompleto; this.stC.textContent = c.cpf; this.st.hidden = false }
}

class Sf {
  constructor({ formEl, resultsEl, apiClient }) { this.f = formEl; this.r = resultsEl; this.a = apiClient; this.qi = this.f.querySelector('#query'); this.f.addEventListener('submit', (e) => this.h(e)) }
  rM(msg, st) { this.r.innerHTML = ''; const p = document.createElement('p'); p.className = 'results__message'; p.textContent = msg; if (st) p.dataset.state = st; this.r.appendChild(p) }
  rR(cs) { this.r.innerHTML = ''; cs.forEach((c) => { const card = document.createElement('div'); card.className = 'result-card'; const name = document.createElement('span'); name.className = 'result-card__name'; name.textContent = c.nomeCompleto; const cpf = document.createElement('span'); cpf.className = 'result-card__cpf'; cpf.textContent = c.cpf; card.append(name, cpf); this.r.appendChild(card) }) }
  async h(ev) {
    ev.preventDefault(); const q = this.qi.value.trim(); if (!q) { this.rM('Informe um nome ou CPF para pesquisar.', 'error'); return }
    this.rM('Pesquisando…', null)
    try {
      const { status, data } = await this.a.s(q)
      if (status === 404) { this.rM('Cidadão não encontrado', null); return }
      if (status >= 400) { this.rM(data.message || 'Erro ao pesquisar.', 'error'); return }
      this.rR(data.resultados)
    } catch (err) { this.rM('Erro de conexão com o servidor. Tente novamente.', 'error') }
  }
}

document.addEventListener('DOMContentLoaded', () => new (class App{
  constructor(){this.a=new Api();this.rf=document.getElementById('register-form');this.sf=document.getElementById('search-form');this.res=document.getElementById('results');this.initReg();this.initSearch()}
  initReg(){const f=this.rf,n=f.querySelector('#fullName'),c=f.querySelector('#cpf'),ne=f.querySelector('#fullName-error'),ce=f.querySelector('#cpf-error'),fb=f.querySelector('#register-feedback'),btn=f.querySelector('button[type=submit]'),st=document.getElementById('stamp'),stN=document.getElementById('stampName'),stC=document.getElementById('stampCpf');c.addEventListener('input',e=>e.target.value=m(e.target.value));f.addEventListener('submit',async e=>{e.preventDefault();ne.textContent='';ce.textContent='';delete n.dataset.invalid;delete c.dataset.invalid;st.hidden=true;const name=n.value.trim(),cpf=c.value.trim();if(!name){ne.textContent='Informe o nome completo.';n.setAttribute('aria-invalid','true');return}if(!cpf){ce.textContent='Informe o CPF.';c.setAttribute('aria-invalid','true');return}btn.disabled=true;fb.textContent='Validando e registrando…';try{const{ok,data}=await this.a.r({nomeCompleto:name,cpf});if(!ok){fb.textContent=data.message||'Não foi possível concluir o cadastro.';if(/cpf/i.test(data.message||'')){ce.textContent=data.message;c.setAttribute('aria-invalid','true')}return}fb.textContent='';stN.textContent=data.cidadao.nomeCompleto;stC.textContent=data.cidadao.cpf;st.hidden=false;f.reset()}catch(err){fb.textContent='Erro de conexão com o servidor. Tente novamente.'}finally{btn.disabled=false}})}
  initSearch(){const f=this.sf,q=f.querySelector('#query'),res=this.res;f.addEventListener('submit',async e=>{e.preventDefault();const v=q.value.trim();res.innerHTML='';if(!v){res.innerHTML='<p class="results__message" data-state="error">Informe um nome ou CPF para pesquisar.</p>';return}res.innerHTML='<p class="results__message">Pesquisando…</p>';try{const{status,data}=await this.a.s(v);if(status===404){res.innerHTML='<p class="results__message">Cidadão não encontrado</p>';return}if(status>=400){res.innerHTML=`<p class="results__message" data-state="error">${data.message||'Erro ao pesquisar.'}</p>`;return}res.innerHTML='';data.resultados.forEach(c=>{const d=document.createElement('div');d.className='result-card';d.innerHTML=`<span class="result-card__name">${c.nomeCompleto}</span><span class="result-card__cpf">${c.cpf}</span>`;res.appendChild(d)})}catch(err){res.innerHTML='<p class="results__message" data-state="error">Erro de conexão com o servidor. Tente novamente.</p>'}})}
})())
