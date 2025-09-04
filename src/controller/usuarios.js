import dayjs from "dayjs";
import { crudUsuario } from "../model/usuarios/crudUsuario.js"
import { listarTurma } from './turmas.js'

async function listarUsuarios() {

    const result = await crudUsuario().listarUsuarios()

    if (result.length === 0) {
        return { status: 404, result: 'Não existe nenhum usuário cadastrado' }
    }

    return { status: 200, result }

}

async function listarUsuario(id) {

    const result = await crudUsuario().listarUsuarios(id)

    if (!result) {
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

    try {
        const [usuario, turma] = await Promise.all([
            listarUsuario(usuarioId),
            listarTurma(turmaId),
        ]);

        if (usuario.status === 404) {
            return { status: usuario.status, result: usuario.result }
        }

        const dataHoje = dayjs()
        const dataFimTurma = dayjs(turma.result?.data_fim)
        const dataInicioTurma = dayjs(turma.result?.data_inicio)
        const comparacaoDataFimTurma = dataHoje.isAfter(dataFimTurma, 'day') || turma.result?.status !== 'disponivel'
        const comparacaoDataInicioTurma = dataHoje.isBefore(dataInicioTurma, 'day')

        if (turma.status === 404 || comparacaoDataFimTurma || comparacaoDataInicioTurma) {
            let result = comparacaoDataInicioTurma ? "A turma ainda não iniciou" : "A turma está encerrada"
            let status = 400

            if (turma.status === 404) {
                result = turma.result;
                status = turma.status;
            }

            return { status, result }
        }

        const curso_id = turma.result.curso_id

        const estaMatriculaCurso = usuario.result.turmas_matriculadas.find(turma_matriculada => turma_matriculada.curso_id === curso_id)

        if (estaMatriculaCurso) {
            return { status: 400, result: "Usuário já está matriculado neste curso" }
        }

        const result = await crudUsuario().criarMatricula(usuarioId, turmaId)

        console.log(result)

        return { status: 201, result: result }

    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }

    console.log('Chegou', usuarioId, turmaId)






    // console.log({ usuario })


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