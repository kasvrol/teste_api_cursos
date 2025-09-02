import { sql } from "../db.js";

async function criarTabelaCursos() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS cursos (
        id TEXT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT  NOT NULL,
        url TEXT NOT NULL,
        tema TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `;
    console.log("Tabela 'cursos' criada com sucesso!");
  } catch (error) {
    console.error("Erro ao criar a tabela:", error);
  } finally {
    await sql.end();
  }
}

criarTabelaCursos();