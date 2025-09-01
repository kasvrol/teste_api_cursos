//Deve ser possível criar, atualizar e excluir um curso.

let cursos = []

function listarCursos() {

    return cursos

}

function criarCurso(curso) {
    /**O curso deve possuir título
     * descrição
     * temas (inovação, tecnologia, marketing, empreendedorismo, agro)
     * URL de imagem ; */

    curso.id = cursos.length + 1
    cursos.push(curso)

    return curso

    // return 'Curso adicionado com sucesso'
}

function atualizarCurso(id, curso) {
    let idCursoRequerido = id - 1

    if (!cursos.length || !cursos[idCursoRequerido]) {
        return "Não existe curso para atualizar"
    }

    cursos[idCursoRequerido] = { ...cursos[idCursoRequerido], ...curso }

    // return 'Curso atualizado com sucesso'

    return cursos[idCursoRequerido]

}

function deletarCurso(id) {
    let idCursoRequerido = id - 1
    if (!cursos.length || !cursos[idCursoRequerido]) {
        return "Não existe curso para deletar"
    }

    let todosOsCursos = []

    cursos.forEach(curso => {
        if (curso.id !== id) {
            todosOsCursos.push(curso)
        }
    })

    cursos = []

    cursos = todosOsCursos

    return cursos
}

export {
    listarCursos, criarCurso, atualizarCurso, deletarCurso
}