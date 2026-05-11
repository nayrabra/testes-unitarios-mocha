import { retornarProduto, adicionarProduto } from '../src/gestaoProdutos.js';
import assert from 'node:assert';

describe("Testes de Gestão de Produtos", function() {

    it("Validar que passando um índice válido o valor será retornado", function() {
        //Arrange (entradas e saídas da função)
        const indice = 0;
        const produtoEsperado = 'trackinas';

        //Act (função que eu estou testando)
        const produtoRetornado = retornarProduto(indice);

        //Assert
        assert.equal(produtoRetornado, produtoEsperado);
    });

    it("Validar que ao adicionar um produto o retorno é o último produto cadastrado", function() {
        //Arrange
        const produtoASerCadastrado = 'Tênis';
        const saidaEsperada = 'Tênis';
        
        //Act   
        const retornoDaFuncao = adicionarProduto(produtoASerCadastrado);

        //Assert
        assert.equal(retornoDaFuncao, saidaEsperada);
    });

    it('Validar que um erro é apresentado ao passar valor vazio como produto', function() {
        // Arrange
        const produtoASerCadastrado = '';
        
        // Act & Assert
        assert.throws(
            function() { adicionarProduto(produtoASerCadastrado) },
            { message: 'Informe um produto' }
        );
    });

});
 