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

async function criarTurma({turma, cursoId}) {

    const validacaoAtributosTurma = turma.titulo && turma.descricao && turma.qtd_vagas && turma.data_inicio && turma.data_fim && cursoId
    if (!validacaoAtributosTurma) {

        return {status: 400, result: 'Erro ao criar turma com valores inválidos'}

    }
    
    const result = await crudTurma().criarTurma(turma, cursoId) 

    if(!result){
        return {status: 500, result: "Erro ao criar turma"}
    }

    return {status: 201, result}
}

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
    listarTurmas, listarTurma, criarTurma
}

// criarTurma, atualizarTurma, deletarTurma