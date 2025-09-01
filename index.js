import express from "express"
import viewCursos from './src/view/cursos.js'

const app = express()

const PORT = 5000

app.listen(PORT, ()=>{
    console.log('API rodando na porta '+PORT)
})

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

viewCursos(app)





