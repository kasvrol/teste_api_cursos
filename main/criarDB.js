import { sql } from "./db.js";
import { randomUUID } from "crypto"

async function apagarTabelas() {
  try {   
    await sql`DROP TABLE IF EXISTS usuarios_turmas;`;
    await sql`DROP TABLE IF EXISTS relacao_temas_cursos;`;
    await sql`DROP TABLE IF EXISTS turmas;`;
    await sql`DROP TABLE IF EXISTS cursos;`;
    await sql`DROP TABLE IF EXISTS temas;`;
    await sql`DROP TABLE IF EXISTS usuarios;`;

    console.error("Tabelas antigas removidas.")
  }  catch (error) {
    console.error("Erro ao criar as tabelas:", error)
  }
}

async function criarTabelas() {
  try {

    console.log("Iniciando a criação das tabelas...");

    await sql`
      DO $$
      BEGIN
          BEGIN
              CREATE TYPE public.status_turma AS ENUM ('disponivel', 'encerrada');
          EXCEPTION
              WHEN duplicate_object THEN
                  NULL;
          END;
      END$$;
      `


    await sql`
      CREATE TABLE IF NOT EXISTS temas (
        id TEXT PRIMARY KEY,
        titulo TEXT NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS cursos (
        id TEXT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT NOT NULL,
        url TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(titulo)
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS turmas (
        id TEXT PRIMARY KEY,
        curso_id TEXT NOT NULL,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT NOT NULL,
        qtd_vagas INT NOT NULL,
        status status_turma NOT NULL DEFAULT 'disponivel',
        data_inicio TIMESTAMP NOT NULL,
        data_fim TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE CASCADE
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `

    await sql`
       CREATE TABLE IF NOT EXISTS relacao_temas_cursos (
        id TEXT PRIMARY KEY,
        curso_id TEXT NOT NULL,
        tema_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE CASCADE,
        FOREIGN KEY (tema_id) REFERENCES temas(id) ON DELETE CASCADE,
        UNIQUE(curso_id, tema_id)
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS usuarios_turmas (
        id TEXT PRIMARY KEY,
        usuario_id TEXT NOT NULL,
        turma_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
        FOREIGN KEY (turma_id) REFERENCES turmas(id) ON DELETE CASCADE,
        UNIQUE(usuario_id, turma_id)
      );
    `

    console.log("\nCriação do banco de dados concluída com sucesso!")
  } catch (error) {
    console.error("Erro ao criar as tabelas:", error)
  }
}

async function seed() {
  try {
    console.log("Iniciando inserção de dados fictícios...");

    const [tema1, tema2, tema3, tema4, tema5] = [randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID()]

    await sql`
      INSERT INTO temas (id, titulo)
      VALUES 
        (${tema1}, 'inovação'),
        (${tema2}, 'tecnologia'),
        (${tema3}, 'marketing'),
        (${tema4}, 'empreendedorismo'),
        (${tema5}, 'agro')
      ON CONFLICT (titulo) DO NOTHING;
    `

    const curso1 = randomUUID()
    const curso2 = randomUUID()
    const curso3 = randomUUID()

    await sql`
      INSERT INTO cursos (id, titulo, descricao, url)
      VALUES 
        (${curso1}, 'Curso de Inovação em Startups', 'Explore como inovar em novos negócios', 'https://imgs.search.brave.com/zpnCnekLR_ptNmVebxWk31HG1GMgsHa_SN9ihOjKZvE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE0LzA5LzkyLzU4/LzM2MF9GXzE0MDk5/MjU4ODVfVnhIcFpW/TTk3bWQ3Q3U2VzBv/SlVxR1JlaHQ2dlo5/cDQuanBn'),
        (${curso2}, 'Curso de Tecnologia no Campo', 'Transformação digital no agronegócio', 'https://imgs.search.brave.com/YesghudZEkZIljIdE2bJRMGhb9Jm2LPe970QZiCGCCI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE2LzAzLzY3LzY2/LzM2MF9GXzE2MDM2/NzY2MTVfRlRDQjBP/ZTdQOXl1UE1EeHlK/WElKYWVnbUhxTDdQ/V3guanBn'),
        (${curso3}, 'Curso de Inovação em Saúde', 'Soluções digitais para desafios da área da saúde', 'https://imgs.search.brave.com/PjYaHi_DETJdlD8lMfuOnUNR-m-8VwQ7VJnCQwdlXoo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZGVzaWduZXZvLmNv/bS9yZXMvdGVtcGxh/dGVzL3RodW1iX3Nt/YWxsL2Nyb3NzLWFu/ZC1hYnN0cmFjdC1z/cGluZS53ZWJw')
      ON CONFLICT (titulo) DO NOTHING;
    `

    await sql`
      INSERT INTO relacao_temas_cursos (id, curso_id, tema_id)
      VALUES 
        (${randomUUID()}, ${curso1}, ${tema1}),
        (${randomUUID()}, ${curso1}, ${tema4}),
        (${randomUUID()}, ${curso2}, ${tema2}),
        (${randomUUID()}, ${curso2}, ${tema5}),
        (${randomUUID()}, ${curso3}, ${tema1}),
        (${randomUUID()}, ${curso3}, ${tema2})
      ON CONFLICT (curso_id, tema_id) DO NOTHING;
  `

    const turma1 = randomUUID()
    const turma2 = randomUUID()
    const turma3 = randomUUID()

    await sql`
      INSERT INTO turmas (id, curso_id, titulo, descricao, qtd_vagas, data_inicio, data_fim)
      VALUES 
        (${turma1}, ${curso1}, 'Turma Inovação - Setembro', 'Turma especial sobre inovação e empreendedorismo', 20, '2025-09-01', '2025-11-01'),
        (${turma2}, ${curso2}, 'Turma AgroTech - Setembro', 'Transformação digital no agro', 25, '2025-09-05', '2025-12-05'),
        (${turma3}, ${curso3}, 'Turma HealthTech - Outubro', 'Inovação tecnológica na área da saúde', 30, '2025-10-05', '2025-12-05')
      ON CONFLICT (id) DO NOTHING;
  `

    const user1 = randomUUID()
    const user2 = randomUUID()

    await sql`
      INSERT INTO usuarios (id, nome, email)
      VALUES 
        (${user1}, 'Ana Souza', 'ana@example.com'),
        (${user2}, 'Carlos Mendes', 'carlos@example.com')
      ON CONFLICT (email) DO NOTHING;
  `

    await sql`
      INSERT INTO usuarios_turmas (id, usuario_id, turma_id)
      VALUES 
        (${randomUUID()}, ${user1}, ${turma1}),
        (${randomUUID()}, ${user2}, ${turma2})
      ON CONFLICT (usuario_id, turma_id) DO NOTHING;
`

    console.log("Seed concluído com sucesso!")
  } catch (error) {
    console.error("Erro ao inserir dados:", error)
  } 
}

async function main() {
  try {
  await apagarTabelas()
   await criarTabelas();
   await seed();
  } catch (error) {
    console.error("Erro geral:", error);
  } finally {
    await sql.end();
    console.log("Conexão com o banco encerrada.");
  }
}

await main();
