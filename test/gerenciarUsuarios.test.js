const {retornarUsuarios, adicionarNovoUsuario} = require ("../src/gerenciarUsuarios");
const {expect} = require ('chai');

describe ("Testar as funçoes de Gestão de usuário", function (){
    it ("Validar que posso adicioanr um novo nome de usuário na lista", function (){
        //1. Adicioanr um novo nome na lista de usuário
        adicionarNovoUsuario('Maria');

        //2. Retornar a lista de usuario na caixa lista de usuario
        const listaDeUsuarios = retornarUsuarios();

        //3. Comparar se o novo está no fim da lista de usuario
        expect(listaDeUsuarios.at(-1)).to.equal('Maria');



    });

});