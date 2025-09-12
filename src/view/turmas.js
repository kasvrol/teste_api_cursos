import { listarTurmas, listarTurma, criarTurma, atualizarTurma, deletarTurma } from "../controller/turmas.js"

/**
 * @swagger
 * tags:
 * name: Turmas
 * description: API para gerenciamento de turmas
 */
function viewTurmas(app) {
    /**
     * @swagger
     * /turmas:
     * get:
     * summary: Lista todas as turmas
     * tags: [Turmas]
     * responses:
     * 200:
     * description: Lista de todas as turmas com o nome do curso.
     * content:
     * application/json:
     * schema:
     * type: array
     * items:
     * allOf:
     * - $ref: '#/components/schemas/Turma'
     * - type: object
     * properties:
     * curso_nome:
     * type: string
     */
    app.get('/turmas', async (req, res) => {
        try {
            const response = await listarTurmas()
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })

    /**
     * @swagger
     * /turmas/{id}:
     * get:
     * summary: Busca uma turma por ID
     * tags: [Turmas]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * required: true
     * description: ID da turma
     * responses:
     * 200:
     * description: Dados da turma
     * 404:
     * description: Turma não encontrada
     */
    app.get('/turmas/:id', async (req, res) => {
        try {
            const response = await listarTurma(req.params.id)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })
    
    /**
     * @swagger
     * /turma:
     * post:
     * summary: Cria uma nova turma
     * tags: [Turmas]
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * type: object
     * properties:
     * curso_id:
     * type: string
     * format: uuid
     * titulo:
     * type: string
     * descricao:
     * type: string
     * qtd_vagas:
     * type: integer
     * data_inicio:
     * type: string
     * format: date-time
     * data_fim:
     * type: string
     * format: date-time
     * responses:
     * 201:
     * description: Turma criada com sucesso
     */
    app.post('/turma', async (req, res) => {
        try {
            const response = await criarTurma(req.body)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })

    /**
     * @swagger
     * /turmas/{id}:
     * put:
     * summary: Atualiza uma turma
     * tags: [Turmas]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * turma: {titulo: "Curso de NodeJS Avançado - Abril", descricao: "Aprenda a construir APIs robustas em abril.", qtd_vagas: 20, data_inicio:"2025-04-01", data_fim:"2025-05-02", status:"disponivel"}
     * required: true
     * description: ID da turma
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * $ref: '#/components/schemas/Turma'
     * responses:
     * 200:
     * description: Turma atualizada com sucesso
     * 404:
     * description: Turma não encontrada
     */
    app.put('/turmas/:id', async (req, res) => {
        try {
            const response = await atualizarTurma(req.params.id, req.body)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })

    /**
     * @swagger
     * /turmas/{id}:
     * delete:
     * summary: Deleta uma turma
     * tags: [Turmas]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * required: true
     * description: ID da turma
     * responses:
     * 200:
     * description: Turma deletada com sucesso
     * 404:
     * description: Turma não encontrada
     */
    app.delete('/turmas/:id', async (req, res) => {
        try {
            const response = await deletarTurma(req.params.id)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })
}

export default viewTurmas