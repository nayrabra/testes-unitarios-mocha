import { calcularAuxilioHomeOffice } from "../src/calculosHomeOffice.js";
import assert from "node:assert";

describe("Teste de Valor de Auxílio", function () {
  
  describe("Teste de Profissional da Tecnologia", function () {
    it("Deve retornar 200.00 quando a profissão for Tecnologia", function () {
      // Arrange (Dado que, Pré-condições)
      const profissao = "Tecnologia";
      const dias = 20;

      // Act (Quando, Ações)
      const resultado = calcularAuxilioHomeOffice(profissao, dias);

      // Assert (Então, Pós-condições)
      assert.equal(resultado, 200.0);
    }); 
  }); 

  describe("Teste dos demais profissionais", function () {
    it("Deve retornar 150.00 quando a profissão for diferente da de Tecnologia", function () {
      // Arrange (Dado que, Pré-condições)
      const profissao = "Recursos Humanos";
      const dias = 10;

      // Act (Quando, Ações)
      const resultado = calcularAuxilioHomeOffice(profissao, dias);

      // Assert (Então, Pós-condições)
      assert.equal(resultado, 150.0);
    }); 
  });

  describe("Teste dos dias inválidos", function () {
    it("Deve retornar uma mensagem de erro quando os dias em casa for menor que 1 e maior que 22", function () {
      // Arrange (Dado que, Pré-condições)
      const profissao = "Recursos Humanos";
      const dias = 0;

      // Assert (Então, Pós-condições)
     assert.throws(
        function() { calcularAuxilioHomeOffice(profissao, dias) },
        { message: 'Quantidade de dias inválidos para o mês comercial' }
      );
    }); 
  });

});
