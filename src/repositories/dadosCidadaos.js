const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

/**
 * Camada de acesso a dados (Repository Pattern).
 * Isola o restante da aplicação dos detalhes do Prisma/Postgres,
 * facilitando testes e eventual troca de tecnologia de persistência.
 */
class RepositorioCidadaos{constructor(client){if(!client){const cs=process.env.DATABASE_URL;if(!cs)throw new Error('DATABASE_URL environment variable is not set');const pool=new Pool({connectionString:cs});client=new PrismaClient({adapter:new PrismaPg(pool)})}this.prisma=client}
async criar({nomeCompleto,cpf}){return this.prisma.cidadao.create({data:{nomeCompleto,cpf}})}
async buscarPorCpf(cpf){return this.prisma.cidadao.findUnique({where:{cpf}})}
async buscarPorNomeOuCpf(q){const cpf=q.replace(/\D/g,'');return this.prisma.cidadao.findMany({where:{OR:[...(cpf?[{cpf}]:[]),{nomeCompleto:{contains:q,mode:'insensitive'}}]},orderBy:{nomeCompleto:'asc'}})}
}
module.exports=RepositorioCidadaos;
