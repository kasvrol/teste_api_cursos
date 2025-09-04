import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudTurma = () => {


    const listarTurmas = async (turmaId) => {
        try {
            if (turmaId) {
                const result = await sql`SELECT * FROM turmas WHERE id LIKE ${turmaId};`

                return result[0]
            }

            return await sql`SELECT * FROM turmas;`
        } catch (error) {
            console.log(error)
        }
    }

    const criarTurma = async (dadosTurma, cursoId) => {

        const id = randomUUID()
        try {
            const turmaCriada = await sql`INSERT INTO turmas (id, titulo, descricao, qtd_vagas, status, data_inicio, data_fim, curso_id) VALUES (${id}, ${dadosTurma.titulo}, ${dadosTurma.descricao}, ${dadosTurma.qtd_vagas}, ${dadosTurma.status}, ${dadosTurma.data_inicio}, ${dadosTurma.data_fim}, ${cursoId}) RETURNING *;`
            return turmaCriada[0]

        } catch (error) {
            console.log(error)
        }
    }

    const atualizarTurma = async (id, dadosTurma) => {

        try {
            await sql`UPDATE turmas SET titulo=${dadosTurma.titulo}, descricao=${dadosTurma.descricao}, qtd_vagas= ${dadosTurma.qtd_vagas}, status=${dadosTurma.status}, data_inicio=${dadosTurma.data_inicio}, data_fim=${dadosTurma.data_fim} WHERE id=${id};`

            const result = await sql`SELECT * FROM turmas WHERE id LIKE ${id};`

            return result[0]

        } catch (error) {
            console.log(error)
        }

    }

    const deletarTurma = async (id) => {
        try {
            await sql`DELETE FROM turmas WHERE id=${id};`

        } catch (error) {
            console.log(error)
        }

    }

    return { listarTurmas, criarTurma, atualizarTurma, deletarTurma }
}