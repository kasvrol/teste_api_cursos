function viewUsuarios(app){
    app.get('/usuarios',(require, response)=>{
        response.send('usuarios')
    })

    app.post('/usuarios',(require, response)=>{
        response.send('usuarios')
    })

    app.put('/usuarios',(require, response)=>{
        response.send('usuarios')
    })

    app.patch('/usuarios',(require, response)=>{
        response.send('usuarios')
    })

    app.delete('/usuarios',(require, response)=>{
        response.send('usuarios')
    })
}



export default viewUsuarios