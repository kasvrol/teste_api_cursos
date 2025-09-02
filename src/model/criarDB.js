import { sql } from "./db.js";

async function criarTabelaCursos() {
  try {
    /* await sql`
      DROP TABLE relacao_temas_cursos;
      DROP TABLE temas_cursos;
      DROP TABLE cursos_turmas;
      DROP TABLE cursos;
      DROP TABLE turmas; 
      DROP TABLE usuarios_turmas;
      DROP TABLE usuarios;
    */

    await sql`
      CREATE TABLE IF NOT EXISTS temas_cursos (
        id TEXT PRIMARY KEY,
        titulo TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
      CREATE TABLE IF NOT EXISTS cursos (
        id TEXT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT  NOT NULL,
        url TEXT NOT NULL,
        tema TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
       CREATE TABLE IF NOT EXISTS relacao_temas_cursos (
        id TEXT PRIMARY KEY,
        curso_id TEXT NOT NULL,
        turma_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
      CREATE TABLE IF NOT EXISTS turmas (
        id TEXT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT NOT NULL,
        qtd_vagas INT NOT NULL,
        status TEXT CHECK (status IN ('disponivel', 'encerrada')) NOT NULL DEFAULT 'disponivel',
        data_inicio TIMESTAMP NOT NULL,
        data_fim TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
      CREATE TABLE IF NOT EXISTS cursos_turmas (
        id TEXT PRIMARY KEY,
        curso_id TEXT NOT NULL,
        turma_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
      CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );`

      await sql`
      CREATE TABLE IF NOT EXISTS usuarios_turmas (
        id TEXT PRIMARY KEY,
        usuario_id TEXT,
        turma_is TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `

    console.log("Criação de DB com sucesso!");
  } catch (error) {
    console.error("Erro ao criar a tabela:", error);
  } finally {
    await sql.end();
  }
}

criarTabelaCursos();