import {describe, expect, test} from '@jest/globals';
import {criarCurso, listarCursos, atualizarCurso, deletarCurso} from '../../controller/cursos.js';

const cursoAgroNegocio = {
  titulo: "Gestão de Agronegócios",
  descricao: "Aprenda a gerenciar cadeias produtivas no setor agrícola com foco em sustentabilidade e rentabilidade.",
  temas: ['agro', 'empreendedorismo'],
  url: "www.imagemagro.com.br/gestao"
};

const cursoStartupRural = {
  titulo: "Startups no Campo",
  descricao: "Descubra como criar uma startup voltada para o agronegócio e leve inovação ao campo.",
  temas: ['agro', 'empreendedorismo', 'tecnologia'],
  url: "www.imagestartup.com.br/rural"
};

const cursoEmpreendedorismoDigital = {
  titulo: "Empreendedorismo Digital",
  descricao: "Aprenda a criar, validar e escalar negócios digitais com foco em inovação e marketing online.",
  temas: ['empreendedorismo', 'tecnologia'],
  url: "www.imageempreende.com.br/digital"
};


describe('criar curso', () => {
  test('Deve possuir título,descrição, temas (inovação, tecnologia, marketing, empreendedorismo, agro), URL de imagem ', () => {

    const curso = criarCurso(cursoAgroNegocio)
    cursoAgroNegocio.id = 1
   
    expect(curso).toEqual(cursoAgroNegocio);
  });
});

describe('criar curso errado', () => {
  test('Deve retornar erro ao tentar criar um curso sem titulo', () => {

    const cursoInvalido = {...cursoAgroNegocio, titulo:""}

    expect(() => criarCurso(cursoInvalido)).toThrow('Erro ao criar cursos com valores inválidos');
  });
});

describe('atualizar curso existente', () => {
  test('Deve atualizar curso cursoStartupRural apenas com titulo', () => {
  
    criarCurso(cursoStartupRural)

    cursoStartupRural.id = 2
    const curso = atualizarCurso(2, {...cursoStartupRural, titulo: 'Startups Rural'})
 
    expect(curso).toEqual({...cursoStartupRural, titulo: 'Startups Rural'});
  });
});


describe('deletar curso', () => {
  test('Deve deletar curso com id = 2', () => {

    let cursos = listarCursos()
    const cursosSalvos = deletarCurso(2)

    cursos = cursos.filter(cursoDeletado => cursoDeletado.id !== 2)

    expect(cursos).toEqual(cursosSalvos);

  });
});