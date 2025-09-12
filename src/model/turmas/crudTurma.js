import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudTurma = () => {


    const listarTurmas = async (turmaId) => {
        try {
            if (turmaId) {
                const result = await sql`
                SELECT 
                    turmas.*, 
                    cursos.titulo AS curso_nome
                FROM 
                        turmas
                JOIN 
                    cursos ON turmas.curso_id = cursos.id
                WHERE 
                    turmas.id = ${turmaId};
                `

                return result[0]
            }

            return await sql`
                SELECT 
                    turmas.*, 
                    cursos.titulo AS curso_nome
                FROM 
                        turmas
                JOIN 
                    cursos ON turmas.curso_id = cursos.id;
                `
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

            const result = await sql`UPDATE turmas SET titulo=${dadosTurma.titulo}, descricao=${dadosTurma.descricao}, qtd_vagas= ${dadosTurma.qtd_vagas}, status=${dadosTurma.status}, data_inicio=${dadosTurma.data_inicio}, data_fim=${dadosTurma.data_fim}, curso_id=${dadosTurma.curso_id} WHERE id=${id} RETURNING *;`

            return result[0]

        } catch (error) {
            console.log(error)
        }

    }

    const deletarTurma = async (id) => {
        console.log('BATEU 4', id)
        try {
            await sql`DELETE FROM turmas WHERE id=${id};`

            return true

        } catch (error) {
            console.log(error)
        }

    }

    return { listarTurmas, criarTurma, atualizarTurma, deletarTurma }
}