import { crudTurma } from "../model/turmas/crudTurma.js"

async function listarTurma(id) {

    const result = await crudTurma().listarTurmas(id)

    if(!result){
        return {status: 404, result: "Turma não existe"}
    }

    return {status: 200, result}

}

async function listarTurmas() {

    const result = await crudTurma().listarTurmas()

    if(!result.length){
        return {status: 404, result: "Não existem turmas registradas"}
    }

    return {status: 200, result}

}

// async function criarTurma(turma) {

//     const validacaoAtributosTurma = turma.titulo && turma.descricao && turma.qtdVagas && turma.status && turma.dataInicio && turma.dataFim
//     if (!validacaoAtributosTurma) {
//         throw new Error('Erro ao criar turma com valores inválidos');

//     }

//     const result = await crudTurmas().criarTurma(turma)

//     return {status: 201, result}
// }

// async function atualizarTurma(id, Turma) {
//     const isThereTurma = await crudTurmas().listarTurmas(id)
    
//     if(!isThereTurma){
//         return {status: 404, message:"O Turma não existe!"}
//     }

//     const result = await crudTurmas().atualizarTurma(id, {...isThereTurma, ...Turma})

//     return {status: 200, result}
// }

// async function deletarTurma(id) {
//     const isThereTurma = await crudTurmas().listarTurmas(id)

//     if(!isThereTurma){
//         return {status: 404, message:"O Turma não existe!"}
//     }
    
//     await crudTurmas().deletarTurma(id)
//     return {status: 200, message:"Turma excluído com sucesso!"}
// }

export {
    listarTurmas, listarTurma
}

// criarTurma, atualizarTurma, deletarTurma