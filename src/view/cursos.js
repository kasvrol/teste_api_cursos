import { listarCursos, criarCurso, atualizarCurso, deletarCurso } from "../controller/cursos.js"

function viewCursos(app){
    app.get('/cursos',(req, res)=>{
        const response = listarCursos()
        res.send(response)
    })

    app.post('/cursos',(req, res)=>{
        const response = criarCurso(req.body)
        res.send(response)
    })

    app.put('/cursos/:id',(req, res)=>{
        const response = atualizarCurso(req.params.id, req.body)
        res.send(response)
    })


    app.delete('/cursos/:id',(req, res)=>{
        const response = deletarCurso(req.params.id)
        res.send(response)
    })
}



export default viewCursos