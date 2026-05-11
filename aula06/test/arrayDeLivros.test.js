import { buscarTituloDoLivroPorID } from '../src/arrayDeLivros.js';
import assert from 'node:assert';

describe('Testando Funções de Gestão de Livros', function() {
    // 3) Escreva um teste automatizado de unidade para testar a condição de busca do titulo por ID.
    it('Deve retornar o título correto ao buscar por um ID existente', function () {
        //Arrange
        const idParaBuscar = 3;
        const tituloEsperado = 'O Pequeno Príncipe';

        //Act
        const resultadoObtido = buscarTituloDoLivroPorID(idParaBuscar);

        //Assert
        assert.equal(resultadoObtido, tituloEsperado)
    });

    it('Deve retornar mensagem de erro ao buscar ID inexistente', function () {
        // Act
        const retornoDaFuncao = buscarTituloDoLivroPorID(6);

        // Assert
        assert.equal(retornoDaFuncao, 'ID não encontrado.');
    });

    it('Validar que um erro será retornado quando o ID não é informado', function () {
        // Act & Assert
        assert.throws(
            function (){ buscarTituloDoLivroPorID() },
            { 
                message: 'O ID precisa ser informado e maior que zero.'
            }
        );
    });

    it('Validar que um erro será retornado quando o ID for nulo', function () {
        // Act & Assert
        assert.throws(
            function (){ buscarTituloDoLivroPorID(null) },
            { 
                message: 'O ID precisa ser informado e maior que zero.'
            }
        );
    });

    it('Validar que ao informar ID igual a 0 um erro será retornado', function () {
        // Act & Assert
        assert.throws(
            function (){ buscarTituloDoLivroPorID(0) },
            { 
                message: 'O ID precisa ser informado e maior que zero.'
            }
        );
    });

});