/** 
    Desafio 03: Calculadora de Auxílio Home Office 
    Grau de Dificuldade: Médio

    Problema: Uma empresa decidiu pagar um auxílio mensal para cobrir despesas de internet e luz dos colaboradores 
    em home office. O cálculo é feito assim: O valor base do auxílio é de R$ 150,00.
    Se o colaborador for da área de "Tecnologia", ele recebe um adicional de R$ 50,00.
    A empresa exige que o colaborador informe quantos dias trabalhou em casa no mês.
    Regra de Segurança: O número de dias deve estar entre 1 e 22. 
    Se for menor que 1 ou maior que 22, o sistema deve lançar um erro: "Quantidade de dias inválidos para o mês comercial"
    .

    --------------------------------------------------------------------------------
    Passo 1 do Workflow: Pensamento Lógico Antes de escrevermos o código JavaScript, 
    aplique os 4 itens do Pensamento Lógico para este problema:

    1 - Entradas: (Quais informações a função precisa receber?)
    - Profissão
    - Dias trabalhados em casa

    2 - Regras: (Quais as restrições das entradas para evitarmos erros?)
    - Mínimo de 1 e máximo de 22 dias trabalhados em casa
    - Recebe o auxílio de R$ 200,00 se for de "Tecnologia"
    - Os demais profissionais recebem o auxílio de R$ 150,00
    - Dias trabalhados deve ser número inteiro
    - Valor do auxílio deve ser decimal

    3 - Processamento: (Qual o passo a passo para somar o auxílio e validar os dias?)
    - Verificar se os dias trabalhados em casa está entre 1 e 22, inclusive
    - Verificar se o profissional a receber o auxílio é de Tecnologia

    4 - Saídas: (O que será retornado ao final?)
    - Se não estiver entre 1 e 22 dias, será lançado o erro "Quantidade de dias inválidos para o mês comercial"
    - Se for de Tecnologia recebe o auxílio de R$ 200,00 
    - Se for de outra área recebe R$ 150,00

    Lembre-se que as Regras servem para garantir que os dados façam sentido antes de iniciarmos o processamento matemático.
**/

export function calcularAuxilioHomeOffice(profissao, diasTrabalhadosEmCasa) {
  if (diasTrabalhadosEmCasa < 1 || diasTrabalhadosEmCasa > 22) {
    throw new Error("Quantidade de dias inválidos para o mês comercial");
  }
  const auxilioBase = 150.0;
  if (profissao == "Tecnologia" || profissao == "tecnologia") {
    return auxilioBase + 50.0;
  } else {
    return auxilioBase;
  }
}
