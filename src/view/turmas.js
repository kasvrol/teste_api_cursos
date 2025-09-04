import { listarTurmas, listarTurma, criarTurma, atualizarTurma, deletarTurma } from "../controller/turmas.js"

function viewUsuarios(app) {
    app.get('/turmas', async (req, res) => {
        try {
            const response = await listarTurma(req.params.id)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }

    })

    app.get('/turmas/:id', async (req, res) => {
        try {
            const response = await listarTurmas(req.params.id)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }

    })

    app.post('/turmas', async (req, res) => {
        try {
            const response = await criarTurma(req.body)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })

    app.put('/turmas/:id', async (req, res) => {
        try {
            const response = await atualizarTurma(req.params.id, req.body)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })


    app.delete('/turmas/:id', async (req, res) => {
        try {
            const response = await deletarTurma(req.params.id)
            console.log(response)
            res.status(response.status).send(response.result)
        } catch (error) {
            res.status(500).send(error)
        }
    })
}

export default viewUsuarios