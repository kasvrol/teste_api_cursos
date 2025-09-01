import {describe, expect, test} from '@jest/globals';
import {listarUsuarios, criarUsuario, atualizarUsuario, deletarUsuario} from '../../controller/usuarios.js';

const usuarioExemplo1 = {
  nome: "João da Silva",
  email: "joao.silva@email.com"
};

const usuarioExemplo2 = {
  nome: "Maria da Silva",
  email: "maria.silva@email.com"
};

describe('criar usuario', () => {
  test('O curso deve possuir nome e email', () => {

    const usuario = criarUsuario(usuarioExemplo1)
    usuarioExemplo1.id = 1
   
    expect(usuario).toEqual(usuarioExemplo1);
  });
});

describe('atualizar usuario existente', () => {
  test('atualizar usuario usuarioExemplo1 apenas com segundo nome', () => {
  
    usuarioExemplo1.id = 1
    const usuario = atualizarUsuario(1, {...usuarioExemplo1, titulo: 'João Eustáquio da Silva'})
 
    expect(usuario).toEqual({...usuarioExemplo1, titulo: 'João Eustáquio da Silva'});
  });
});


describe('deletar usuario existente', () => {
  test('deletar usuario com id = 2', () => {
    criarUsuario(usuarioExemplo2)
    let usuarios = listarUsuarios()
    const usuariosSalvos = deletarUsuario(2)

    usuarios = usuarios.filter(usuarioDeletado => usuarioDeletado.id !== 2)


    expect(usuarios).toEqual(usuariosSalvos);

   console.log( listarUsuarios())
  });
});