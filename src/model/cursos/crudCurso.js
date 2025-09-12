import { randomUUID } from "crypto"
import { sql } from "../../../main/db.js"

export const crudCurso = () => {


    const listarCursos = async (id) => {
        try {
            if (id) {
                const result = await sql`
                 SELECT
                    c.id AS curso_id,
                    c.titulo AS curso_titulo,
                    c.descricao AS curso_descricao,
                    c.url AS curso_url,
                    (
                        SELECT json_agg(
                            json_build_object(
                                'turma_id', tur.id,
                                'turma_titulo', tur.titulo,
                                'descricao', tur.descricao,
                                'qtd_vagas', tur.qtd_vagas,
                                'data_inicio', tur.data_inicio,
                                'data_fim', tur.data_fim,
                                'status', tur.status
                            )
                        )
                        FROM turmas tur
                        WHERE tur.curso_id = c.id AND tur.status = 'disponivel'
                    ) AS turmas_disponiveis,
                    (
                    SELECT json_agg(t.titulo)
                    FROM relacao_temas_cursos rtc
                    JOIN temas t ON t.id = rtc.tema_id
                    WHERE rtc.curso_id = c.id
                    ) AS temas
                FROM
                    cursos c
                WHERE
                    c.id ILIKE ${`%${id}%`}
                `
                return result[0]
            }

            return await sql`SELECT * FROM cursos;`
        } catch (error) {
            console.log(error)
        }
    }

    const listarCursoTituloTema = async (query) => {
        try {
            const temas = query.temas ? query.temas.replace(/^"+|"+$/g, '').trim().split(',') : [];
            let titulo = query.titulo

            if (titulo) {
                titulo = titulo.replace(/^"+|"+$/g, '').trim();
            }
            const result = await sql`
              SELECT
                c.id AS curso_id,
                c.titulo AS curso_titulo,
                c.descricao AS curso_descricao,
                c.url AS curso_url,
                (
                  SELECT COALESCE(json_agg(
                    json_build_object(
                      'turma_id', tur.id,
                      'turma_titulo', tur.titulo,
                      'descricao', tur.descricao,
                      'qtd_vagas', tur.qtd_vagas,
                      'data_inicio', tur.data_inicio,
                      'status', tur.status,
                      'data_fim', tur.data_fim
                    )
                  ), '[]'::json)
                  FROM turmas tur
                  WHERE tur.curso_id = c.id AND tur.status = 'disponivel'
                ) AS turmas_disponiveis,
                (
                  SELECT COALESCE(json_agg(t.titulo), '[]'::json)
                  FROM relacao_temas_cursos rtc
                  JOIN temas t ON t.id = rtc.tema_id
                  WHERE rtc.curso_id = c.id
                ) AS temas
              FROM cursos c
              ${titulo ? sql`WHERE c.titulo ILIKE ${'%' + titulo + '%'}` : sql``}
            `;

            if (temas.length) {

                const response = result.filter(
                    curso => curso.temas.length && curso.temas.some(tema => temas.includes(tema))
                );

                return response
            }

            return result

        } catch (error) {
            console.log(error)
        }
    };


    const criarCurso = async (dadosCurso) => {


        try {
            let id = randomUUID()

            const temas = await sql`SELECT * FROM temas;`
            const filtrarTemas = temas.filter(tema => dadosCurso.temas.includes(tema.titulo))

            const buscarTemaId = filtrarTemas.map(tema => tema.id)

            const cursoCriado = await sql`INSERT INTO cursos (id, titulo, descricao, url) VALUES (${id}, ${dadosCurso.titulo}, ${dadosCurso.descricao}, ${dadosCurso.url}) RETURNING *;`

            for (let index = 0; index < buscarTemaId.length; index++) {
                id = randomUUID()
                await sql`
                  INSERT INTO relacao_temas_cursos (id, curso_id, tema_id) 
                  VALUES (
                    ${randomUUID()}, 
                    ${cursoCriado[0].id}, 
                    ${buscarTemaId[index]}
                  )
                  ON CONFLICT (curso_id, tema_id) DO NOTHING;
                `;
            }

            return { ...cursoCriado[0], temas: filtrarTemas }

        } catch (error) {
            console.log(error)
        }
    }

    const atualizarCurso = async (id, dadosCurso) => {

        try {
           const curso = await sql`UPDATE cursos SET titulo=${dadosCurso.titulo}, descricao=${dadosCurso.descricao}, url=${dadosCurso.url} WHERE id=${id} RETURNING *;`

            if (dadosCurso.temas.length) {

                await sql`
                DELETE FROM relacao_temas_cursos WHERE curso_id = ${id};`
                

                const temas = await sql`SELECT * FROM temas;`

                const filtrarTemas = temas.filter(tema => dadosCurso.temas.includes(tema.titulo))

                const buscarTemaId = filtrarTemas.map(tema => tema.id)

                for (let index = 0; index < buscarTemaId.length; index++) {
                    await sql`
                      INSERT INTO relacao_temas_cursos (id, curso_id, tema_id) 
                      VALUES (
                        ${randomUUID()}, 
                        ${id},
                        ${buscarTemaId[index]}
                      )
                      ON CONFLICT (curso_id, tema_id) DO NOTHING;
                    `;
                }

            }
            return curso[0]

        } catch (error) {
            console.log(error)
        }

    }

    const deletarCurso = async (id) => {
        try {
            await sql`DELETE FROM cursos WHERE id=${id};`

        } catch (error) {
            console.log(error)
        }

    }

    return { listarCursos, listarCursoTituloTema, criarCurso, atualizarCurso, deletarCurso }
}