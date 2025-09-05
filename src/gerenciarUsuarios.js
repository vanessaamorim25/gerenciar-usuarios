const usuarios = ['matheus','marcos','lucas','joão'];

//f


//funcao que retorna a lista de usuaris

function retornarUsuarios(){

    return usuarios;
}
//Acrescenta um novo nome de usuário passado no momento da chamada da função ao fim da lista.
function adicionarNovoUsuario (nome){
    usuarios.push (nome);
}
module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario

}