import { describe, expect, test } from '@jest/globals';
import { criarCurso, listarCursos, atualizarCurso, deletarCurso } from '../../controller/cursos.js';
import { listaCursosMock } from './mockCusos.js'

describe('criar curso', () => {
  test('Deve possuir título,descrição, tema (inovação, tecnologia, marketing, empreendedorismo, agro), URL de imagem ', async () => {

    const curso = await criarCurso(listaCursosMock[0])
    curso.result.id = ''
    delete curso.result.created_at
    delete curso.result.updated_at
    listaCursosMock[0].id = ''

    expect(curso.result).toEqual(listaCursosMock[0]);
  });
});

// describe('criar curso errado', () => {
//   test('Deve retornar erro ao tentar criar um curso sem titulo', () => {

//     const cursoInvalido = {...cursoAgroNegocio, titulo:""}

//     expect(() => criarCurso(cursoInvalido)).toThrow('Erro ao criar cursos com valores inválidos');
//   });
// });

describe('atualizar curso existente', () => {
  test('Deve atualizar curso listaCursosMock[1] apenas com titulo', async () => {

    const criarCursoTeste = await criarCurso(listaCursosMock[1])
    const atualizarCursoTeste = await atualizarCurso(criarCursoTeste.result.id, { ...criarCursoTeste.result, titulo: 'Startups Rural' })

    listaCursosMock[1].id = ''

    delete atualizarCursoTeste.result.created_at
    delete atualizarCursoTeste.result.updated_at
    atualizarCursoTeste.result.id = ''

    expect({ ...listaCursosMock[1], titulo: 'Startups Rural' }).toEqual(atualizarCursoTeste.result);
  });
});


describe('deletar curso', () => {
  test('Deve deletar curso com id do curso gerado para teste', async () => {
    const criarCursoTeste = await criarCurso(listaCursosMock[2])

    await deletarCurso(criarCursoTeste.result.id)

    const buscarCurso = await listarCursos(criarCursoTeste.result.id)

    expect(buscarCurso.result).toEqual(undefined);

  });
});