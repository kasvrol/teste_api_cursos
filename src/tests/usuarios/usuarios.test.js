import {describe, expect, test} from '@jest/globals';
import { criarUsuario, listarUsuario, deletarUsuario, matricularUsuarioTurma } from "../../controller/usuarios.js";
import { criarCurso } from "../../controller/cursos.js";
import { criarTurma } from "../../controller/turmas.js";

describe("Testes de Usuários", () => {
  let usuarioCriado = null;

  it("deve criar um usuário válido", async () => {
    const usuario = {
      nome: "Usuário Teste",
      email: `usuario${Date.now()}@exemplo.com`
    };

    const response = await criarUsuario(usuario);
    expect(response.status).toBe(200);
    usuarioCriado = response.result;
  });

  it("deve listar um usuário pelo ID", async () => {
    const response = await listarUsuario(usuarioCriado.id);
    expect(response.status).toBe(200);
    expect(response.result.id).toBe(usuarioCriado.id);
  });

  it("deve deletar um usuário", async () => {
    const response = await deletarUsuario(usuarioCriado.id);
    expect(response.status).toBe(200);
  });
});



describe("Testes de Matrícula de Usuários em Turmas", () => {
  let usuario = null;
  let turma = null;

  beforeAll(async () => {
    const userResp = await criarUsuario({
      nome: "Aluno Matricula",
      email: `matricula${Date.now()}@teste.com`
    });
    usuario = userResp.result;

    const curso = {
      titulo: `Curso Matricula ${Date.now()}`,
      descricao: "Curso com matrícula ativa",
      url: "https://meucurso.com/matricula",
      temas: ["empreendedorismo", "inovação"]
    };

    const cursoCriado = (await criarCurso(curso)).result;

    const turmaResp = await criarTurma({
      curso_id: cursoCriado.id,
      turma: {
        titulo: "Turma Matricula",
        descricao: "Turma para testes de matrícula",
        qtd_vagas: 10,
        data_inicio: "2025-09-01T00:00:00Z",
        data_fim: "2025-12-01T00:00:00Z"
      }
    });

    turma = turmaResp.result;
  });

  it("deve matricular um usuário em uma turma", async () => {
    const response = await matricularUsuarioTurma(usuario.id, turma.id);
    expect(response.status).toBe(201);
  });

  it("não deve permitir matrícula repetida no mesmo curso", async () => {
    const response = await matricularUsuarioTurma(usuario.id, turma.id);
    expect(response.status).toBe(409);
    expect(response.result).toBe("Usuário já está matriculado neste curso");
  });
});