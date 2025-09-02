import { sql } from "./db.js";

async function criarTabelaCursos() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `;
    console.log("Tabela 'usuarios' criada com sucesso!");
  } catch (error) {
    console.error("Erro ao criar a tabela:", error);
  } finally {
    await sql.end();
  }
}

criarTabelaCursos();