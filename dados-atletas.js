/**
Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9,25333333
 */

class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }
    calcularCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return "Infantil"
        }
        else if (this.idade >= 12 && this.idade <= 13) {
            return "Juvenil"
        }
        else if (this.idade >= 14 && this.idade <= 15) {
            return "Intermediario"
        }
        else if (this.idade >= 16 && this.idade <= 30) {
            return "Adulto"
        }
       return "Demais idades"
    }
    calculaIMC(){
       return this.peso / (this.altura * this.altura)
    }
    calculaMediaValida(){
        let valorInicial = 0;
        let notasOrganizadas = this.notas.sort((a,b)=>b-a).slice(1,4)
        let somaDasNotas = notasOrganizadas.reduce((total, atual)=>{
            return total + atual
        }, valorInicial)
        return somaDasNotas / notasOrganizadas.length;
    }
    obtemNomeAtleta(){
        console.log(`Nome: ${this.nome}`)
    }
    obtemIdadeAtleta(){
        console.log(`Idade: ${this.idade}`)
    }
    obtemPesoAtleta(){
        console.log(`Peso: ${this.peso}`)
    }
    obtemAlturaAtleta(){
        console.log(`Altura: ${this.altura}`)
    }
    obtemNotasAtleta(){
        console.log(`Notas: ${this.notas}`)
    }
    obtemCategoria(){
        console.log(`Categoria: ${this.calcularCategoria()}`)
    }
    obtemIMC(){
        console.log(`IMC: ${this.calculaIMC()}`)
    }
    obtemMediaValida(){
        console.log(`Média válida: ${this.calculaMediaValida()}`)
    }

}

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

atleta.obtemNomeAtleta()
atleta.obtemIdadeAtleta()
atleta.obtemPesoAtleta()
atleta.obtemAlturaAtleta()
atleta.obtemNotasAtleta()
atleta.obtemCategoria()
atleta.obtemIMC()
atleta.obtemMediaValida()