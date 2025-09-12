import { listarCurso, criarCurso, atualizarCurso, deletarCurso, listarCursoTituloTema } from "../controller/cursos.js"

/**
 * @swagger
 * tags:
 * name: Cursos
 * description: API para gerenciamento de cursos
 */
function viewCursos(app){
    
    /**
     * @swagger
     * /cursos/{id}:
     * get:
     * summary: Busca um curso por ID
     * tags: [Cursos]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * required: true
     * description: ID do curso
     * responses:
     * 200:
     * description: Dados do curso, incluindo turmas e a relação de temas.
     * content:
     * application/json:
     * schema:
     * $ref: '#/components/schemas/CursoResponse'
     * 404:
     * description: Curso não encontrado
     */
    app.get('/cursos/:id',async (req, res)=>{ 
        const response = await listarCurso(req.params.id) 
       res.status(response.status).send(response.result) 
    }) 

    /**
     * @swagger
     * /cursos:
     * get:
     * summary: Lista ou filtra cursos
     * tags: [Cursos]
     * parameters:
     * - in: query
     * name: titulo
     * schema:
     * type: string
     * description: Filtrar cursos por parte do título
     * - in: query
     * name: temas
     * schema:
     * type: array<string>
     * description: Filtrar por temas, separados por vírgula (ex: tecnologia,inovação)
     * responses:
     * 200:
     * description: Lista de cursos que correspondem ao filtro.
     * content:
     * application/json:
     * schema:
     * type: array
     * items:
     * $ref: '#/components/schemas/CursoResponse'
     */
    app.get('/cursos', async (req, res)=>{ 
        
        const response = await listarCursoTituloTema(req.query) 
        res.status(response.status).send(response.result) 
    }) 

    /**
     * @swagger
     * /cursos:
     * post:
     * summary: Cria um novo curso
     * tags: [Cursos]
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * type: object
     * properties:
     * titulo:
     * type: string
     * descricao:
     * type: string
     * url:
     * type: string
     * temas:
     * type: array
     * items:
     * type: string
     * description: "Array com os títulos dos temas a serem associados."
     * turmas:
     * type: array
     * items:
     * type: object
     * properties:
     * titulo: { type: string }
     * descricao: { type: string }
     * qtd_vagas: { type: integer }
     * data_inicio: { type: string, format: date-time }
     * data_fim: { type: string, format: date-time }
     * status: { type: string }
     * example:
     * titulo: "Curso de NodeJS Avançado"
     * descricao: "Aprenda a construir APIs robustas."
     * url: "http://example.com/nodejs"
     * temas: ["tecnologia", "inovação"]
     * turmas: [{titulo: "Curso de NodeJS Avançado - Abril", descricao: "Aprenda a construir APIs robustas em abril.", qtd_vagas: 20, data_inicio:"2025-04-01", data_fim:"2025-05-02", status:"disponivel"}
     * temas: ["tecnologia", "inovação"]}]
     * responses:
     * 201:
     * description: Curso criado com sucesso
     */
    app.post('/cursos', async (req, res)=>{ 
        try{ 
            const response = await criarCurso(req.body) 
            res.status(response.status).send(response.result) 
        }catch(error){ 
            res.status(500).send(error) 
        } 
         
    }) 

    /**
     * @swagger
     * /cursos/{id}:
     * put:
     * summary: Atualiza um curso existente e sua relação de temas
     * tags: [Cursos]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * required: true
     * description: ID do curso a ser atualizado
     * turmas: [{titulo: "Curso de NodeJS Avançado - Abril", descricao: "Aprenda a construir APIs robustas em abril.", qtd_vagas: 20, data_inicio:"2025-04-01", data_fim:"2025-05-02", status:"disponivel"}]
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * $ref: '#/components/schemas/CursoUpdate'
     * example:
     * titulo: "Título Atualizado do Curso"
     * descricao: "Descrição atualizada."
     * url: "http://example.com/updated"
     * temas: ["tecnologia", "marketing"]
     * responses:
     * 200:
     * description: Curso atualizado com sucesso
     * 404:
     * description: Curso não encontrado
     */
    app.put('/cursos/:id', async (req, res)=>{ 
        try{ 
            const response = await atualizarCurso(req.params.id, req.body) 
           res.status(response.status).send(response.result) 
        }catch(error){ 
            res.status(500).send(error) 
        } 
    }) 

    /**
     * @swagger
     * /cursos/{id}:
     * delete:
     * summary: Deleta um curso
     * tags: [Cursos]
     * parameters:
     * - in: path
     * name: id
     * schema:
     * type: string
     * format: uuid
     * required: true
     * description: ID do curso a ser deletado
     * responses:
     * 200:
     * description: Curso deletado com sucesso
     * 404:
     * description: Curso não encontrado
     */
    app.delete('/cursos/:id', async (req, res)=>{ 
        try{ 
            const response = await deletarCurso(req.params.id) 
           res.status(response.status).send(response.result) 
        }catch(error){ 
            res.status(500).send(error) 
        }         
    }) 
} 

export default viewCursos