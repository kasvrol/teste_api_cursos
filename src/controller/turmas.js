import { crudTurma } from "../model/turmas/crudTurma.js"

async function listarTurma(id) {

    const result = await crudTurma().listarTurmas(id)

    if (!result) {
        return { status: 404, result: "Turma não existe" }
    }

    return { status: 200, result }

}

async function listarTurmas() {

    const result = await crudTurma().listarTurmas()

    if (!result.length) {

        return { status: 404, result: "Não existem turmas registradas" }
    }

    return { status: 200, result }

}

async function criarTurma({ turma, curso_id }) {

    const validacaoAtributosTurma = turma.titulo && turma.descricao && turma.qtd_vagas && turma.data_inicio && turma.data_fim && curso_id
    if (!validacaoAtributosTurma) {

        return { status: 400, result: 'Erro ao criar turma com valores inválidos' }

    }

    const result = await crudTurma().criarTurma(turma, curso_id)

    if (!result) {
        return { status: 500, result: "Erro ao criar turma" }
    }

    return { status: 201, result }
}

async function atualizarTurma(id, turma) {
    const isThereTurma = await crudTurma().listarTurmas(id)

    if (!isThereTurma) {
        return { status: 404, result: "A turma não existe!" }
    }
    const result = await crudTurma().atualizarTurma(id, { ...isThereTurma, ...turma })

    return { status: 200, result }
}

async function deletarTurma(id) {
    const isThereTurma = await crudTurma().listarTurmas(id)

    if (!isThereTurma) {
        return { status: 404, result: "A turma não existe!" }
    }

    const result = await crudTurma().deletarTurma(id)
    console.log(result)

    if (result) {
        return { status: 200, result: "Turma deletada com sucesso!" }
    }

    return { status: 500, result: "Erro ao tentar deletar turma!" }
}

export {
    listarTurmas, listarTurma, criarTurma, atualizarTurma, deletarTurma
}
