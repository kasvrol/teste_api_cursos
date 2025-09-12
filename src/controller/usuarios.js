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

async function listarUsuario(email) { 

    const result = await crudUsuario().listarUsuarios(email.toLowerCase())

    if (!result) {
        return { status: 404, result: 'Usuário não existe' }
    }

    return { status: 200, result }
}

async function criarUsuario(usuario) {

    const validacaoAtributosUsuario = usuario.nome && usuario.email

    if (!validacaoAtributosUsuario) {
        return { status: 400, result: 'Erro ao criar usuarios com valores inválidos' }

    }

    const result = await crudUsuario().criarUsuario(usuario)

    if (result.status == 409) return { status: result.status, result: result.message }

    return { status: 200, result }
}

async function matricularUsuarioTurma(usuarioEmail, turmaId) {
    try {
        const [usuario, turma] = await Promise.all([
            listarUsuario(usuarioEmail),
            listarTurma(turmaId.turma_id),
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
            return { status: 409, result: "Usuário já está matriculado neste curso" }
        }

   
        const result = await crudUsuario().criarMatricula(usuario.result.usuario_id, turmaId.turma_id)

        if (result.status == 409) {
            return { status: result.status, result: result.message }
        }

        return { status: 201, result }

    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}

async function deletarUsuario(email) {
    const isThereUsuario = await crudUsuario().listarUsuarios(email)

    if (!isThereUsuario) {
        return { status: 404, result: "O usuário não existe!" }
    }

    await crudUsuario().deletarUsuario(email)
    return { status: 200, result: "Usuário deletado com sucesso!" }
}

export {
    listarUsuarios, listarUsuario, criarUsuario, matricularUsuarioTurma, deletarUsuario
}