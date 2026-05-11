/*
    Preciso de uma função capaz de receber o salário de um funcionário e a sua senioridade atual (junior, pleno ou senior). 
    A função terá que aplicar um bônus confirme a senioridade: junior = R$ 50, pleno = R$ 100 e senior = R$ 1000. 
    A função deve retornar o valor do salário já com o bônus embutido.

    1. Entradas
    - Salário
    - Senioridade

    2. Regras (com relação as entradas)
    - Senioridade pode ser junior, pleno ou senior
    - Salário é um decimal

    3. Processamento
    - Se a senioridade for junior, salário + 50
    - Se a senioridade for pleno, salário + 100
    - Se a senioridade for senior, salário + 1000

    4. Saídas
    - Salário com bônus aplicado
*/
export function adicionarBonusPorSenioridade(salario, senioridade) {
  if (senioridade == "junior") {
    return salario + 50;
  }
  if (senioridade == "pleno") {
    return salario + 100;
  }
  if (senioridade == "senior") {
    return salario + 1000;
  }
}

/*
    Preciso de uma função que seja capaz de permitir que o usuário venda dias de suas férias. 
    Basicamente, os dias de férias são calculados com base no valor bruto do salário mensal (sempre contado como 30, 
    independente da quantidade de dias do mês). Logo, um funcionário que ganha 3000 por mês e quer vender 1 dia de férias, 
    vai receber R$100 pela venda. 

    1. Entradas
    - Salario mensal
    - Dias de férias 


    2. Regras (com relação as entradas)
    - Salário é um numero decimal positivo
    - Mínimo de 1 dia e máximo de 30 dias vendidos

    3. Processamento
    - Salário bruto / 30 = Salário diário
    - Salário diário * quantidade de dias vendidos
    - Verificar se os dias a vender está entre 1 e 30, inclusive

    4. Saídas
    - Valor a receber pelos dias vendidos
    - Se não estiver entre 1 e 30 dias lançar erro 
*/

export function calcularValorDaVendaDeDiasDeFerias(salarioMensal, diasAVender) {
  // Regras
  if (diasAVender < 1 || diasAVender > 30) {
    throw new Error("As férias devem ter no mínimo 1 dia e no máximo 30");
  }
  // Processamento
  const salarioDiario = salarioMensal / 30;
  return salarioDiario * diasAVender;
}
