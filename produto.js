class Produto {
    constructor(nome,preco,categoria){
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
    }
    exibirDetalhes(){
        return`Cliente: ${this.nome} ${this.idade}`
    }

}
module.exports = Produto