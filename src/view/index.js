import viewCursos from "./cursos.js";
import viewTurmas from "./turmas.js";
import viewUsuarios from "./usuarios.js";

function rotas(app){
    viewCursos(app)
    viewTurmas(app)
    viewUsuarios(app)
}

export default rotas