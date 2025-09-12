import { crudCurso } from "../model/cursos/crudCurso.js"
import { atualizarTurma, criarTurma } from "./turmas.js"

async function listarCurso(id) {

    const result = await crudCurso().listarCursos(id)

    if (!result) {
        return { status: 404, result: "Esse curso não foi registrado" }
    }

    return { status: 200, result }

}

async function listarCursoTituloTema(query) {
    const result = await crudCurso().listarCursoTituloTema(query)
  
    if (!Array.isArray(result)) {
        return { status: 404, result: "Não exitem resultados para sua busca" }
    }

    return { status: 200, result }

}

async function criarCurso(curso) {
    let turmas = []

    const validacaoAtributosCurso = curso.titulo && curso.descricao && curso.temas.length && curso.url
    if (!validacaoAtributosCurso) {
        return { status: 400, result:'Erro ao criar cursos com valores inválidos'}
    }

    const cursoCriado = await crudCurso().criarCurso(curso)

    if(!cursoCriado){
        return { status: 500, result:'Erro ao criar curso' }    
    }

    if (!curso.turmas) {

        return { status: 201, result:  cursoCriado}
    } 

    for(let index=0; index<curso.turmas.length; index++){
        const turma = await criarTurma({turma: curso.turmas[index], curso_id: cursoCriado.id})
        turmas.push(turma)
    } 

    const result = {...cursoCriado, turmas: turmas.result}

    return { status: 201, result }
}

async function atualizarCurso(id, curso) {
    const isThereCurso = await crudCurso().listarCursos(id)
    const turmas = []
    if (!isThereCurso) {
        return { status: 404, message: "O curso não existe!" }
    }

    await crudCurso().atualizarCurso(id, { ...isThereCurso, ...curso })

    if(curso.turmas){
        for(let index=0; index<curso.turmas.length; index++){
            let turma

            console.log(curso.turmas[index])
            
            if(curso.turmas[index].id){
                turma = await atualizarTurma({id:curso.turmas[index].id ,turma: curso.turmas[index]})
            }else{
                console.log('index',curso.turmas[index])
                turma = await criarTurma({turma: curso.turmas[index], curso_id: id})
            }
            
            turmas.push(turma)
        } 
    }

    return { status: 200, result:"Curso atualizado com sucesso" }
}

async function deletarCurso(id) {
    const isThereCurso = await crudCurso().listarCursos(id)

    if (!isThereCurso) {
        return { status: 404, message: "O curso não existe!" }
    }

    await crudCurso().deletarCurso(id)
    return { status: 200, message: "Curso excluído com sucesso!" }
}

export {
    listarCurso, criarCurso, atualizarCurso, deletarCurso, listarCursoTituloTema
}