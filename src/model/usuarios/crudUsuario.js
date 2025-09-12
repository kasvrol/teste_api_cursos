import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudUsuario = () => {


    const listarUsuarios = async (email) => {
        try {
            if (email) {

                console.log(email, "email")

                const result = await sql`
                SELECT
                    u.id AS usuario_id,
                    u.nome AS usuario_nome,
                    u.email AS usuario_email,
                    COALESCE(
                    json_agg(
                        jsonb_build_object(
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
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'
                    ) AS turmas_matriculadas
                FROM
                    usuarios u
                LEFT JOIN
                    usuarios_turmas ut ON u.id = ut.usuario_id
                LEFT JOIN
                    turmas t ON ut.turma_id = t.id
                LEFT JOIN
                    cursos c ON t.curso_id = c.id
                WHERE
                    u.email ILIKE ${'%' + email + '%'}
                GROUP BY
                    u.id, u.nome, u.email;`

                return result[0]
            }

            return await sql`
             SELECT
                    u.id AS usuario_id,
                    u.nome AS usuario_nome,
                    u.email AS usuario_email,
                    COALESCE(
                    json_agg(
                        jsonb_build_object(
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
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'
                    ) AS turmas_matriculadas
                FROM
                    usuarios u
                LEFT JOIN
                    usuarios_turmas ut ON u.id = ut.usuario_id
                LEFT JOIN
                    turmas t ON ut.turma_id = t.id
                LEFT JOIN
                    cursos c ON t.curso_id = c.id
                GROUP BY
                    u.id, u.nome, u.email;
            `
        } catch (error) {
            console.log(error)
            return null
        }
    }

    const criarUsuario = async (dadosUsuario) => {

        const id = randomUUID()
        try {
            const result = await sql`INSERT INTO usuarios (id, nome, email) VALUES (${id}, ${dadosUsuario.nome}, ${dadosUsuario.email}) RETURNING *;`

            return result[0]

        } catch (error) {
            console.log(error)
            return { status: 409, message: "Usuário já existe" }
        }
    }

    const criarMatricula = async (usuarioId, turmaId) => {
        const id = randomUUID()
        try {
            const result = await sql`INSERT INTO usuarios_turmas (id, usuario_id, turma_id) VALUES (${id}, ${usuarioId}, ${turmaId})  RETURNING *;`

            return result[0]

        } catch (error) {
            console.log(error)

            return { status: 409, message: "Usuário já está matriculado na turma" }
        }

    }

    const deletarUsuario = async (email) => {
        try {
            await sql`DELETE FROM usuarios WHERE email=${email};`

        } catch (error) {
            return null
        }

    }

    return { listarUsuarios, criarUsuario, criarMatricula, deletarUsuario }
}