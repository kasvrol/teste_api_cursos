function viewCursos(app){
    app.get('/cursos',(require, response)=>{
        response.send('cursos')
    })

    app.post('/cursos',(require, response)=>{
        response.send('cursos')
    })

    app.put('/cursos',(require, response)=>{
        response.send('cursos')
    })

    app.patch('/cursos',(require, response)=>{
        response.send('cursos')
    })

    app.delete('/cursos',(require, response)=>{
        response.send('cursos')
    })
}



export default viewCursos