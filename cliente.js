class cliente {
    constructor(nome,idade,email){
        this.nome = nome;
        this.idade = idade;
        this.email = email;
    }
    exibirInfo(){
        return`\nCliente: ${this.nome} 🤷 \n Idade do Cliente: ${this.idade} 😜 \n Email: ${this.email} 👀 \n`
    }
    exibirCompra(){
        return `${this.nome} Compra Realizada com sucesso! ✔`
    }
}
module.exports = cliente
