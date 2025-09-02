import { randomUUID } from "crypto"
import { sql } from "../db.js"

export const crudCurso = () => {


    const listarCursos = async (id) => {
        try {
            if (id) {
                const result = await sql`SELECT * FROM cursos WHERE id LIKE ${id};`
                console.log(result[0], "AKIIIII")
                return result[0]
            }
    
            return await sql`SELECT * FROM cursos;`
        } catch (error) {
            console.log(error)
        }        
    }

    const criarCurso = async (dadosCurso) => {

        const id = randomUUID()
        try {
            await sql`INSERT INTO cursos (id, titulo, descricao, url, tema) VALUES (${id}, ${dadosCurso.titulo}, ${dadosCurso.descricao}, ${dadosCurso.url}, ${dadosCurso.tema});`


            const result = await sql`SELECT * FROM cursos WHERE id LIKE ${id};`

            return result[0]

        } catch (error) {
            console.log(error)
        }
    }

    const atualizarCurso = async (id, dadosCurso) => {
       
        try {
            await sql`UPDATE cursos SET titulo=${dadosCurso.titulo}, descricao=${dadosCurso.descricao}, url=${dadosCurso.url}, tema=${dadosCurso.tema} WHERE id=${id};`


            const result = await sql`SELECT * FROM cursos WHERE id LIKE ${id};`

            return result[0]

        } catch (error) {
            console.log(error)
        }

    }

    const deletarCurso = async (id) => {
        console.log(id, "AKIIIII")
        try {
            await sql`DELETE FROM cursos WHERE id=${id};`

        } catch (error) {
            console.log(error)
        }   
        
    }

    return { listarCursos, criarCurso, atualizarCurso, deletarCurso }
}