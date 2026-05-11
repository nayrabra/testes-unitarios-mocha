import { pegarNomeDoProduto, adicionarProduto } from '../src/gestaoProdutos.js';
import assert from 'node:assert';

describe('Testando Funções de Gestão de Produtos', function() {

    it('Validar que posso informar um indice para trazer o nome do produto', function() {
        //Arrange (o que eu preciso para testar a função?)
        const indiceDoProdutoQueQueroTestar = 0;
        const nomeDoProdutoQueEsperoReceber = 'Trackinas';

        //Act
        const retornoDaFuncao = pegarNomeDoProduto(indiceDoProdutoQueQueroTestar, nomeDoProdutoQueEsperoReceber)

        //Assert
        assert.equal(retornoDaFuncao, nomeDoProdutoQueEsperoReceber);
    });

    it('Validar que ao adicionar um produto a função retorna o nome do último produto cadastrado', function () {
        // Arrange (o que eu preciso para testar a função?)
        const produtoASerCadastrado = {
            nome: 'Magic Mouse',
            preco: 2000.00,
            estoque: 5
        };
        const nomeQueEsperoReceber = 'Magic Mouse';

        // Act
        const retornoDaFuncao = adicionarProduto(produtoASerCadastrado);

        // Assert
        assert.equal(retornoDaFuncao, nomeQueEsperoReceber);
    });

    it('Validar que um erro é lançado ao não informar o nome do produto', function () {
        // Arrange (o que eu preciso para testar a função?)
        const produtoASerCadastrado = {
            nome: '',
            preco: 2000.00,
            estoque: 5
        };

        // Act & Assert
        assert.throws(
            function() { adicionarProduto(produtoASerCadastrado); },
            {
                message: 'Informe o nome do produto'
            }
        );
    });
});
