import express from "express"
import rotas from './view/index.js'
import cors from 'cors';
import setupSwagger from '../swaggerConfig.js';

const app = express()

const PORT = 5000

app.listen(PORT, ()=>{
    console.log('API rodando na porta '+PORT)
})

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());

setupSwagger(app);
rotas(app)





