require('dotenv').config()
const RepositorioCidadaos = require('../../src/repositories/dadosCidadaos')
const ServicoCidadao = require('../../src/services/ServicoCidadao')
const { ErroApp } = require('../../src/errors/AppError')

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Method not allowed' })
  try {
    const q = (req.query && req.query.q) || (req.url && req.url.split('?')[1] ? Object.fromEntries(new URLSearchParams(req.url.split('?')[1])).q : '') || ''
    const repo = new RepositorioCidadaos()
    const service = new ServicoCidadao(repo)
    const cs = await service.pesquisar(q)
    return res.status(200).json({ resultados: cs.map(c => c.paraJSON()) })
  } catch (e) {
    if (e instanceof ErroApp) return res.status(e.codigoStatus).json({ message: e.message })
    if (e && e.code === 'P2002') return res.status(409).json({ message: 'Já existe um cidadão cadastrado com este CPF.' })
    console.error(e)
    return res.status(500).json({ message: 'Erro interno no servidor.' })
  }
}
