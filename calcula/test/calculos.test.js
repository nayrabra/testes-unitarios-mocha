import { calcularMedia } from "../src/calculos.js";
import assert from "node:assert";

describe("Testes relacionados a cálculos", function () {
  describe("Testes do cálculo da média", function () {
    it("Validar que a média entre 8 e 6 é 7", function () {
      const resultado = calcularMedia(8, 6);
      assert.equal(resultado, 7);
    });

    it("Validar que a média entre -8 e 2 é -3", function () {
      const resultado = calcularMedia(-8, 2);
      assert.equal(resultado, -3);
    });
  });
});
