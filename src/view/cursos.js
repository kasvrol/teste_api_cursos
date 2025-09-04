import { listarCurso, criarCurso, atualizarCurso, deletarCurso, listarCursoTituloTema } from "../controller/cursos.js"

function viewCursos(app){
    app.get('/cursos/:id',async (req, res)=>{
        const response = await listarCurso(req.params.id)
       res.status(response.status).send(response.result)
    })

    app.get('/cursos', async (req, res)=>{
        const response = await listarCursoTituloTema(req.query)
        console.log(response.result)
       res.status(response.status).send(response.result)
    })

    app.post('/cursos', async (req, res)=>{
        try{
            const response = await criarCurso(req.body)
            res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
        
    })

    app.put('/cursos/:id', async (req, res)=>{
        try{
            const response = await atualizarCurso(req.params.id, req.body)
           res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }
    })


    app.delete('/cursos/:id',(req, res)=>{
        try{
            const response = deletarCurso(req.params.id)
           res.status(response.status).send(response.result)
        }catch(error){
            res.status(500).send(error)
        }        
    })
}

export default viewCursos