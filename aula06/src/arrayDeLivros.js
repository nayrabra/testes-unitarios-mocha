// 1) Criar um vetor com 5 livros contendo as seguintes propriedades: ID, titulo, tema, preco.
const livros = [
    {
        id: 1,
        titulo: 'Dom Quixote',
        tema: 'sátira às antigas novelas de cavalaria',
        preco: 80
    },
    {
        id: 2,
        titulo: 'Cem anos de solidão',
        tema: 'solidão',
        preco: 100
    },
    {
        id: 3,
        titulo: 'O Pequeno Príncipe',
        tema: 'filosofia, amizade',
        preco: 50
    },
    {
        id: 4,
        titulo: 'Sapiens',
        tema: 'história da humanidade',
        preco: 75.99
    },
    {
        id: 5,
        titulo: 'O Diário de Anne Frank',
        tema: 'segunda guerra mundial, holocausto',
        preco: 189.99
    }
]


// 2) [Básico] Crie uma função que receba o ID de um livro e retorne o seu titulo. Exemplo de chamada da função:
//    buscarTituloDoLivroPorID(99) -> 'Titulo do Livro de ID 99'
export function buscarTituloDoLivroPorID(id) {
    if (!id || id <= 0) {
        throw new Error('O ID precisa ser informado e maior que zero.')
    }

    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id == id) {
            return livros[i].titulo;
        }
    }

    return 'ID não encontrado.'
}

// 4) [Avançado] Validar se o ID foi informado e é maior que 0.
// 5) Escreva dois testes automatizados de unidade para testar as condições de envio incorreto de ID.
// 6) Adicionar o Mochawesome para gerar relatórios em HTML.