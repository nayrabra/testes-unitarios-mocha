const produtos = ["trackinas","ps4","camiseta nike","Boneco do Mandaloriano","Macbook Pro M5"];
//Função que seja capaz de receber um índice e retornar o elemento contido naquele indice de vetor de produtos
//ex. retornarProduto(1) retorna 'ps4'
export function retornarProduto(indiceDoProduto) {
  return produtos.at(indiceDoProduto);
}

// Função que seja capaz de receber um produto, inserir ele no vetor de produtos e retornar o ultimo valor contido no vetor.
// Exemplo: adicionarProduto('Tênis') -> 'Tênis'
export function adicionarProduto(produto) {
  if(produto == "") {
    throw new Error("Informe um produto");
  }
  produtos.push(produto);
  return produtos.at(-1); //retorna o ultimo produto adicionado
}
