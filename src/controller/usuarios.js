//Deve ser possível criar e excluir um usuário.
let usuarios = []

function listarUsuarios() {

    return usuarios

}

function criarUsuario(usuario) {
    /** O usuário deve possuir nome e email.*/

    usuario.id = usuarios.length + 1
    usuarios.push(usuario)

    return usuario

    // return 'usuario adicionado com sucesso'
}

function atualizarUsuario(id, usuario) {
    let idusuarioRequerido = id - 1

    if (!usuarios.length || !usuarios[idusuarioRequerido]) {
        return "Não existe usuario para atualizar"
    }

    usuarios[idusuarioRequerido] = { ...usuarios[idusuarioRequerido], ...usuario }

    // return 'usuario atualizado com sucesso'

    return usuarios[idusuarioRequerido]

}

function deletarUsuario(id) {
    let idusuarioRequerido = id - 1
    if (!usuarios.length || !usuarios[idusuarioRequerido]) {
        return "Não existe usuario para deletar"
    }

    let todosOsusuarios = []

    usuarios.forEach(usuario => {
        if (usuario.id !== id) {
            todosOsusuarios.push(usuario)
        }
    })

    usuarios = []

    usuarios = todosOsusuarios

    return usuarios
}

export {
    listarUsuarios, criarUsuario, atualizarUsuario, deletarUsuario
}