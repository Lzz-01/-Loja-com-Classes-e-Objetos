const Produto = require("./produto");

class Loja {
  constructor(nome) {
    this.nome = nome;
    this.produtos = [];
  }

  adicionarProduto(Produto) {
    this.produtos.push(Produto);
    console.log("Produto Adicionado com sucesso! ✅");
  }

  listarProdutos() {
    console.log(this.produtos);
  }
}
module.exports = Loja;