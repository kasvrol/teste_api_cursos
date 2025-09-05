import {describe, expect, test} from '@jest/globals';
import { criarTurma, listarTurma, deletarTurma } from "../controllers/turmas.js";
import { criarCurso } from "../controllers/cursos.js";

describe("Testes de Turmas", () => {
  let turmaCriada = null;
  let cursoCriado = null;

  beforeAll(async () => {
    const curso = {
      titulo: "Curso para Turmas",
      descricao: "Curso com várias turmas",
      url: "https://meucurso.com/turmas",
      temas: ["agro", "tecnologia"]
    };
    cursoCriado = (await criarCurso(curso)).result;
  });

  it("deve criar uma turma válida", async () => {
    const turma = {
      titulo: "Turma Teste Jest",
      descricao: "Turma criada via teste",
      qtd_vagas: 15,
      data_inicio: "2025-10-01T00:00:00Z",
      data_fim: "2025-11-01T00:00:00Z"
    };

    const response = await criarTurma({ turma, curso_id: cursoCriado.id });
    expect(response.status).toBe(201);
    turmaCriada = response.result;
  });

  it("deve retornar uma turma pelo ID", async () => {
    const response = await listarTurma(turmaCriada.id);
    expect(response.status).toBe(200);
    expect(response.result.id).toBe(turmaCriada.id);
  });

  it("deve deletar uma turma", async () => {
    const response = await deletarTurma(turmaCriada.id);
    expect(response.status).toBe(200);
  });
});