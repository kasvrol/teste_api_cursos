import { crudCurso } from "../model/cursos/crudCurso.js"
// import { criarTurma, listarTurmas } from "./turmas.js"

async function listarCurso(id) {

    const result = await crudCurso().listarCursos(id)

    if (!result) {
        return { status: 404, result: "Esse curso não foi registrado" }
    }

    return { status: 200, result }

}

async function listarCursoTituloTema(query) {
    const result = await crudCurso().listarCursoTituloTema(query)
  
    if (!Array.isArray(result)) {
        return { status: 404, result: "Não exitem resultados para sua busca" }
    }

    return { status: 200, result }

}

async function criarCurso(curso) {

    const validacaoAtributosCurso = curso.titulo && curso.descricao && curso.tema && curso.url
    if (!validacaoAtributosCurso) {
        throw new Error('Erro ao criar cursos com valores inválidos');

    }

    const resultadoCurso = await crudCurso().criarCurso(curso)

    console.log({ resultadoCurso })

    if (!curso.turmas) {
        return { status: 201, result }

    }

    const resultadoTurma = criarTurma(curso.turmas)

    console.log({ resultadoTurma })

    return { status: 201, result }
}

async function atualizarCurso(id, curso) {
    const isThereCurso = await crudCurso().listarCursos(id)

    if (!isThereCurso) {
        return { status: 404, message: "O curso não existe!" }
    }

    const result = await crudCurso().atualizarCurso(id, { ...isThereCurso, ...curso })

    return { status: 200, result }
}

async function deletarCurso(id) {
    const isThereCurso = await crudCurso().listarCursos(id)

    if (!isThereCurso) {
        return { status: 404, message: "O curso não existe!" }
    }

    await crudCurso().deletarCurso(id)
    return { status: 200, message: "Curso excluído com sucesso!" }
}

export {
    listarCurso, criarCurso, atualizarCurso, deletarCurso, listarCursoTituloTema
}