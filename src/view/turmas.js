function viewTurmas(app){
    app.get('/turmas',(require, response)=>{
        response.send('turmas')
    })

    app.post('/turmas',(require, response)=>{
        response.send('turmas')
    })

    app.put('/turmas',(require, response)=>{
        response.send('turmas')
    })

    app.patch('/turmas',(require, response)=>{
        response.send('turmas')
    })

    app.delete('/turmas',(require, response)=>{
        response.send('turmas')
    })
}



export default viewTurmas