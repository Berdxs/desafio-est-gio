const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({ connectionString: process.env.DIRECT_URL })

async function resetDb() {
  try {
    console.log('🔄 Limpando tabela citizens...')
    const client = await pool.connect()
    await client.query('DELETE FROM citizens')
    await client.release()
    console.log('✓ Tabela limpa com sucesso!')
  } catch (err) {
    console.error('❌ Erro ao limpar:', err.message)
  } finally {
    await pool.end()
  }
}

resetDb()
