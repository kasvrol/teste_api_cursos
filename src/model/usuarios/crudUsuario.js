import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudCurso = () => {


    const listarUsuarios = async (id) => {
        try {
            if (id) {
                const result = await sql`SELECT * FROM usuarios WHERE id LIKE ${id};`
                return result[0]
            }
    
            return await sql`SELECT * FROM usuarios;`
        } catch (error) {
            console.log(error)
        }        
    }

    const criarUsuario = async (dadosUsuario) => {

        const id = randomUUID()
        try {
            await sql`INSERT INTO usuarios (id, nome, email) VALUES (${id}, ${dadosUsuario.nome}, ${dadosUsuario.email});`


            const result = await sql`SELECT * FROM usuarios WHERE id LIKE ${id};`

            return result[0]

        } catch (error) {
            console.log(error)
        }
    }

    const atualizarUsuario = async (id, dadosUsuario) => {
       
        try {
            await sql`UPDATE usuarios SET nome=${dadosUsuario.nome}, email=${dadosUsuario.email} WHERE id=${id};`


            const result = await sql`SELECT * FROM usuarios WHERE id LIKE ${id};`

            return result[0]

        } catch (error) {
            console.log(error)
        }

    }

    const deletarUsuario = async (id) => {
        try {
            await sql`DELETE FROM usuarios WHERE id=${id};`

        } catch (error) {
            console.log(error)
        }   
        
    }

    return { listarUsuarios, criarUsuario, atualizarUsuario, deletarUsuario }
}