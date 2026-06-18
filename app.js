const Cliente = require('./cliente');
const Loja = require('./loja');
const Produto = require('./produto');


const cliente1 = new Cliente('Lázaro', 16, 'lazaro@gmail.com');
const cliente2 = new Cliente('Nicole', 18, 'Nicole@gmail.com');


const produto1 = new Produto('Desodorante', 15, 'Higiene');
const produto2 = new Produto('Makita', 200, 'Construção');
const produto3 = new Produto('CousCous', 50, 'Alimento');

const loja = new Loja('Temos TUDO');

console.log(cliente1.exibirInfo());
console.log(cliente2.exibirInfo());
console.log('\n')

loja.adicionarProduto(produto1);
loja.adicionarProduto(produto2);
loja.adicionarProduto(produto3);
console.log('\n')


loja.listarProdutos();