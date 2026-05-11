const produtos = [
    {
        nome: 'Trackinas',
        preco: 1.49,
        estoque: 50
    },
    {
        nome: 'PS4',
        preco: 3999.99,
        estoque: 25
    },
    {
        nome: 'Macbook Pro',
        preco: 21490.00,
        estoque: 5
    }
];

console.log(produtos[0].nome)

// Faça uma função para retornar o nome de um dos produtos a partir do seu índice.
// Exemplo: pegarNomeDoProduto(2) -> 'Macbook Pro'
export function pegarNomeDoProduto(indice) {
    return produtos[indice].nome;
}

/** Faça uma função para registrar um novo produto informado pelo usuário da função e então retorne
 o nome do último produto do vetor.
 Exemplo: adicionarProduto(
   {
       nome: 'Macbook Pro',
       preco: 5999.99,
       estoque: 5
   }
 ) -> 'Macbook Pro' **/

export function adicionarProduto(produto) {
    if (produto.nome == '') {
        throw new Error ('Informe o nome do produto');
    }
    produtos.push(produto);
    return produtos.at(-1).nome; //retorna o ultimo
}