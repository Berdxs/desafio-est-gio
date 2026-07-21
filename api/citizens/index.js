require('dotenv').config()
const RepositorioCidadaos = require('../../src/repositories/dadosCidadaos')
const ServicoCidadao = require('../../src/services/ServicoCidadao')
const { ErroApp } = require('../../src/errors/AppError')

async function parseJsonBody(req) {
  if (req.body) return req.body
  return await new Promise((resolve, reject) => {
    let s = ''
    req.on('data', (c) => s += c)
    req.on('end', () => { if (!s) return resolve({}); try { resolve(JSON.parse(s)) } catch (e) { reject(e) } })
    req.on('error', reject)
  })
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' })
  try {
    const body = await parseJsonBody(req)
    const repo = new RepositorioCidadaos()
    const service = new ServicoCidadao(repo)
    const c = await service.registrar({ nomeCompleto: body.nomeCompleto, cpf: body.cpf })
    return res.status(201).json({ message: 'Cidadão cadastrado com sucesso!', cidadao: c.paraJSON() })
  } catch (e) {
    if (e instanceof ErroApp) return res.status(e.codigoStatus).json({ message: e.message })
    if (e && e.code === 'P2002') return res.status(409).json({ message: 'Já existe um cidadão cadastrado com este CPF.' })
    console.error(e)
    return res.status(500).json({ message: 'Erro interno no servidor.' })
  }
}
