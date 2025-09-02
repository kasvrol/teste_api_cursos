import { crudCurso } from "../model/cursos/crudCurso.js"

let cursos = []

async function listarCursos(id) {

    const result = await crudCurso().listarCursos(id)
    return {status: 200, result}

}

async function criarCurso(curso) {

    const validacaoAtributosCurso = curso.titulo && curso.descricao && curso.tema && curso.url
    if (!validacaoAtributosCurso) {
        throw new Error('Erro ao criar cursos com valores inválidos');

    }

    const result = await crudCurso().criarCurso(curso)

    return {status: 201, result}
}

async function atualizarCurso(id, curso) {
    const isThereCurso = await crudCurso().listarCursos(id)
    
    if(!isThereCurso){
        return {status: 404, message:"O curso não existe!"}
    }

    const result = await crudCurso().atualizarCurso(id, {...isThereCurso, ...curso})

    return {status: 200, result}
}

async function deletarCurso(id) {
    const isThereCurso = await crudCurso().listarCursos(id)

    if(!isThereCurso){
        return {status: 404, message:"O curso não existe!"}
    }
    
    await crudCurso().deletarCurso(id)
    return {status: 200, message:"Curso excluído com sucesso!"}
}

export {
    listarCursos, criarCurso, atualizarCurso, deletarCurso
}