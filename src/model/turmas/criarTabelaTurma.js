import { sql } from "./db.js";

async function criarTabelaTurmas() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS turmas (
        id TEXT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT NOT NULL,
        qtd_vagas INT NOT NULL,
        status TEXT CHECK (status IN ('disponivel', 'encerrada')) NOT NULL DEFAULT 'disponivel',
        data_inicio TIMESTAMP NOT NULL,
        data_fim TIMESTAMP NOT NULL
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`
    console.log("Tabela 'turmas' criada com sucesso!");
  } catch (error) {
    console.error("Erro ao criar a tabela:", error);
  } finally {
    await sql.end();
  }
}

criarTabelaTurmas();