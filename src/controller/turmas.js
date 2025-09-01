/**Deve ser possível criar, atualizar e excluir uma turma para um curso. 
 * Um curso pode ter múltiplas turmas. 
 */
let turmas = []

function listarTurmas() {

    return turmas

}

function criarTurma(turma) {
    /** A turma deve possuir título, descrição, quantidade de
vagas, status (disponível, encerrado), data de início e data de fim;*/

    turma.id = turmas.length + 1
    turmas.push(turma)

    return turma

    // return 'turma adicionado com sucesso'
}

function atualizarTurma(id, turma) {
    let idturmaRequerido = id - 1

    if (!turmas.length || !turmas[idturmaRequerido]) {
        return "Não existe turma para atualizar"
    }

    turmas[idturmaRequerido] = { ...turmas[idturmaRequerido], ...turma }

    // return 'turma atualizado com sucesso'

    return turmas[idturmaRequerido]

}

function deletarTurma(id) {
    let idturmaRequerido = id - 1
    if (!turmas.length || !turmas[idturmaRequerido]) {
        return "Não existe turma para deletar"
    }

    let todasAsturmas = []

    turmas.forEach(turma => {
        if (turma.id !== id) {
            todosOsturmas.push(turma)
        }
    })

    turmas = []

    turmas = todasAsturmas

    return turmas
}

export {
    listarTurmas, criarTurma, atualizarTurma, deletarTurma
}