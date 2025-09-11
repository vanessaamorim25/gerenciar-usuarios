const usuarios = [
    {
        nome:"Matheus",
        email:"matheus.silva@gospel"

    },
    {
        nome:"Marcos",
        email:"marcos.silva@gospel"

    },
    {
        nome:"Lucas",
        email:"lucas.silva@gospel"

    },
    {
        nome:"João",
        email:"joao.silva@gospel"

    }


];

//f


//funcao que retorna a lista de usuaris

function retornarUsuarios(){

    return usuarios;
}
//Acrescenta um novo nome de usuário passado no momento da chamada da função ao fim da lista.
function adicionarNovoUsuario (usuario){
    usuarios.push (usuario);
}
module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario

}