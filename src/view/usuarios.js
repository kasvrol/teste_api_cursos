import { listarUsuarios, listarUsuario, criarUsuario, matricularUsuarioTurma, deletarUsuario } from "../controller/usuarios.js"

/**
 * @swagger
 * tags:
 * name: Usuarios
 * description: API para gerenciamento de usuários e matrículas
 */
function viewUsuarios(app){
    /**
     * @swagger
     * /usuarios:
     * get:
     * summary: Lista todos os usuários
     * tags: [Usuarios]
     * responses:
     * 200:
     * description: Lista de usuários com suas matrículas
     * content:
     * application/json:
     * schema:
     * type: array
     * items:
     * $ref: '#/components/schemas/UsuarioResponse'
     */
    app.get('/usuarios',async (req, res)=>{
        const response = await listarUsuarios()
       res.status(response.status).send(response.result)
    })

    /**
     * @swagger
     * /usuarios/{email}:
     * get:
     * summary: Busca um usuário por e-mail
     * tags: [Usuarios]
     * parameters:
     * - in: path
     * name: email
     * schema:
     * type: string
     * format: email
     * required: true
     * description: E-mail do usuário
     * responses:
     * 200:
     * description: Dados do usuário e suas matrículas
     * content:
     * application/json:
     * schema:
     * $ref: '#/components/schemas/UsuarioResponse'
     * 404:
     * description: Usuário não encontrado
     */
    app.get('/usuarios/:id',async (req, res)=>{ // A rota usa :id mas o controller trata como e-mail
        const response = await listarUsuario(req.params.id)
       res.status(response.status).send(response.result)
    })

    /**
     * @swagger
     * /usuarios:
     * post:
     * summary: Cria um novo usuário
     * tags: [Usuarios]
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * type: object
     * properties:
     * nome:
     * type: string
     * email:
     * type: string
     * format: email
     * responses:
     * 200:
     * description: Usuário criado com sucesso
     * 409:
     * description: Usuário já existe (e-mail duplicado)
     */
    app.post('/usuarios', async (req, res)=>{
        try{
            const response = await criarUsuario(req.body)
            res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
    })

    /**
     * @swagger
     * /usuarios/{email}:
     * put:
     * summary: Matricula um usuário em uma turma
     * tags: [Usuarios]
     * description: "Esta rota matricula um usuário em uma turma específica. Regras: a turma deve estar 'disponivel' e dentro do período de datas. O usuário não pode se matricular em duas turmas do mesmo curso."
     * parameters:
     * - in: path
     * name: email
     * schema:
     * type: string
     * format: email
     * required: true
     * description: E-mail do usuário a ser matriculado
     * requestBody:
     * required: true
     * content:
     * application/json:
     * schema:
     * type: object
     * properties:
     * turma_id:
     * type: string
     * format: uuid
     * description: ID da turma na qual o usuário será matriculado
     * responses:
     * 201:
     * description: Matrícula realizada com sucesso
     * 400:
     * description: A turma não está disponível para matrícula
     * 404:
     * description: Usuário ou turma não encontrados
     * 409:
     * description: Conflito - Usuário já está matriculado neste curso ou nesta turma
     */
    app.put('/usuarios/:id', async (req, res)=>{ // A rota usa :id mas o controller trata como e-mail
        try{
            const response = await matricularUsuarioTurma(req.params.id, req.body.turma_id)
           res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
    })

    /**
     * @swagger
     * /usuarios/{email}:
     * delete:
     * summary: Deleta um usuário por e-mail
     * tags: [Usuarios]
     * parameters:
     * - in: path
     * name: email
     * schema:
     * type: string
     * format: email
     * required: true
     * description: E-mail do usuário a ser deletado
     * responses:
     * 200:
     * description: Usuário deletado com sucesso
     * 404:
     * description: Usuário não encontrado
     */
    app.delete('/usuarios/:id', async(req, res)=>{ // A rota usa :id mas o controller trata como e-mail
        try{
            const response = await deletarUsuario(req.params.id)
            res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }         
    })
}

export default viewUsuarios