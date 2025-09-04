import dayjs from "dayjs";
import { crudUsuario } from "../model/usuarios/crudUsuario.js"

async function listarUsuarios() {

    const result = await crudUsuario().listarUsuarios()

    console.log({ result })

    if (result.length === 0) {
        return { status: 404, result: 'Não existe nenhum usuário cadastrado' }
    }

    return { status: 200, result }

}

async function listarUsuario(id) {

    console.log({ id })

    const result = await crudUsuario().listarUsuarios(id)

    console.log({ result })

    if (!result || result.length === 0) {
        return { status: 404, result: 'Usuário não existe' }
    }

    return { status: 200, result }

}

async function criarUsuario(Usuario) {

    const validacaoAtributosUsuario = Usuario.titulo && Usuario.descricao && Usuario.tema && Usuario.url
    if (!validacaoAtributosUsuario) {
        throw new Error('Erro ao criar Usuarios com valores inválidos');

    }

    const result = await crudUsuario().criarUsuario(Usuario)

    return { status: 201, result }
}

async function matricularUsuarioTurma(usuarioId, turmaId) {

    console.log({ usuarioId, turmaId })

    const [usuario, turma] = await Promise.all([
        listarUsuarios(usuarioId),
        listarTurmas(turmaId),
    ]);

    console.log({ usuario, turma })

    if (usuario.length === 0) {
        return { status: 404, message: "O usuario não existe!" }
    }

    const dataFimTurma = dayjs(turma?.[0].data_fim)
    const dataInicioTurma = dayjs(turma?.[0].data_inicio)
    const comparacaoDataFimTurma = dataHoje.isAfter(dataFimTurma, 'day') || turma?.[0].status !== 'disponivel'
    const comparacaoDataInicioTurma = dataHoje.isBefore(dataInicioTurma, 'day')

    if (turma.length === 0 || comparacaoDataFimTurma || comparacaoDataInicioTurma) {
        let message = comparacaoDataInicioTurma ? "A turma ainda não iniciou" : "A turma está encerrada"
        let status = 400

        [message, status] = turma.length === 0 ? [message, status] : ["A turma não existe", 404]
        console.log({ message, status })

        return { status, message }
    }

    console.log({ usuario })


    // const result = await crudUsuario().atualizarUsuario(usuarioId, turmaId)

    return { status: 200, result }
}

async function deletarUsuario(id) {
    const isThereUsuario = await crudUsuario().listarUsuarios(id)

    if (!isThereUsuario) {
        return { status: 404, message: "O Usuario não existe!" }
    }

    await crudUsuario().deletarUsuario(id)
    return { status: 200, message: "Usuario excluído com sucesso!" }
}

export {
    listarUsuarios, listarUsuario, criarUsuario, matricularUsuarioTurma, deletarUsuario
}