import { describe, expect, test } from '@jest/globals';
import { criarCurso, listarCurso, deletarCurso } from "../../controller/cursos.js";

describe("Testes de Curso", () => {
  let cursoCriado = null;

  it("deve criar um curso válido", async () => {
    const curso = {
      titulo: "Curso de Testes",
      descricao: "Curso voltado para testes automatizados",
      url: "https://meucurso.com/testes",
      temas: ["inovação", "tecnologia"]
    };

    const response = await criarCurso(curso);
    expect(response.status).toBe(201);
    expect(response.result.titulo).toBe(curso.titulo);
    cursoCriado = response.result;
  });

  it("deve retornar curso pelo ID", async () => {
    const response = await listarCurso(cursoCriado.id);
    expect(response.status).toBe(200);
    expect(response.result.id).toBe(cursoCriado.curso_id);
  });

  it("deve deletar um curso com sucesso", async () => {
    const response = await deletarCurso(cursoCriado.id);
    expect(response.status).toBe(200);
  });
});