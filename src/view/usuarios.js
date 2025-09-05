import { listarUsuarios, listarUsuario, criarUsuario, matricularUsuarioTurma, deletarUsuario } from "../controller/usuarios.js"

function viewUsuarios(app){
    app.get('/usuarios',async (req, res)=>{
        const response = await listarUsuarios()
       res.status(response.status).send(response.result)
    })

    app.get('/usuarios/:id',async (req, res)=>{
        console.log("BATEUU")
        const response = await listarUsuario(req.params.id)
       res.status(response.status).send(response.result)
    })

    app.post('/usuarios', async (req, res)=>{
        try{
            const response = await criarUsuario(req.body)
            res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
        
    })

    app.put('/usuarios/:id', async (req, res)=>{
        try{
            const response = await matricularUsuarioTurma(req.params.id, req.body.turmaId)
           res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
    })


    app.delete('/usuarios/:id', async(req, res)=>{
        try{
            const response = await deletarUsuario(req.params.id)
            res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }        
    })
}

export default viewUsuarios