import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudUsuario = () => {


    const listarUsuarios = async (usuarioId) => {
        try {
            if (usuarioId) {
                const result = await sql`
                SELECT
                    u.id AS usuario_id,
                    u.nome AS usuario_nome,
                    u.email AS usuario_email,
                    json_agg(
                        json_build_object(
                            'turma_id', t.id,
                            'turma_titulo', t.titulo,
                            'turma_descricao', t.descricao,
                            'data_inicio', t.data_inicio,
                            'data_fim', t.data_fim,
                            'curso_id', c.id,
                            'curso_titulo', c.titulo,
                            'curso_descricao', c.descricao,
                            'curso_url', c.url
                        )
                    ) AS turmas_matriculadas 
                FROM
                    usuarios u
                JOIN
                    usuarios_turmas ut ON u.id = ut.usuario_id
                JOIN
                    turmas t ON ut.turma_id = t.id
                JOIN
                    cursos c ON t.curso_id = c.id
                WHERE
                    u.id LIKE ${usuarioId} 
                GROUP BY
                    u.id, u.nome, u.email;`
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

    const criarMatricula = async (id, dadosUsuario) => {

        try {

            await sql`SELECT *.usuarios, *.turmas FROM usuarios WHERE id LIKE ${id};`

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

    return { listarUsuarios, criarUsuario, criarMatricula, deletarUsuario }
}