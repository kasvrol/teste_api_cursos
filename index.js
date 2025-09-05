import express from "express"
import rotas from './src/view/index.js'
import cors from 'cors';

const app = express()

const PORT = 5000

app.listen(PORT, ()=>{
    console.log('API rodando na porta '+PORT)
})

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());

rotas(app)





