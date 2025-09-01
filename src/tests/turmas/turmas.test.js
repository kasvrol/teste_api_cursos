import {describe, expect, test} from '@jest/globals';
import { listarTurmas, criarTurma, atualizarTurma, deletarTurma} from '../../controller/turmas.js';

const turma1 = {
  titulo: "Turma A - Desenvolvimento Web",
  descricao: "Turma voltada para iniciantes em programação web.",
  quantidadeVagas: 30,
  status: "disponível",
  dataInicio: "2025-09-15",
  dataFim: "2025-12-15"
};

const turma2 = {
  titulo: "Turma B - Empreendedorismo no Agro",
  descricao: "Foco em inovação e negócios no setor agropecuário.",
  quantidadeVagas: 25,
  status: "encerrado",
  dataInicio: "2025-05-01",
  dataFim: "2025-08-01"
};

const turma3 = {
  titulo: "Turma C - Computação em Nuvem",
  descricao: "Curso técnico sobre uso de cloud computing para empresas.",
  quantidadeVagas: 20,
  status: "disponível",
  dataInicio: "2025-10-10",
  dataFim: "2026-01-10"
};



describe('criar turma', () => {
  test('A turma deve possuir título, descrição, quantidade devagas, status (disponível, encerrado), data de início e data de fim', () => {

    const turmaCriada = criarTurma(turma1)
    turma1.id = 1
   
    expect(turmaCriada).toEqual(turma1);
  });
});

describe('atualizar turma existente', () => {
  test('atualizar turma turma1 apenas com titulo', () => {
  
    const turma1Atualizada = atualizarTurma(1, {...turma1, titulo: 'Desenvolvimento Web'})
 
    expect(turma1Atualizada).toEqual( {...turma1, titulo: 'Desenvolvimento Web'});
  });
});


describe('deletar turma', () => {
  test('deletar turma com id = 1', () => {

    let listarTodasTurmas = listarTurmas()
    const turmasSalvas = deletarTurma(1)

    listarTodasTurmas = listarTodasTurmas.filter(cursoDeletado => cursoDeletado.id !== 1)


    expect(listarTodasTurmas).toEqual(turmasSalvas);

  });
});