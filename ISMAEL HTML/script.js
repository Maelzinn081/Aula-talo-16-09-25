// let valor1 = 1
// let valor2 = 2
// let resultado = Somar(valor1, valor2)

// function Somar(){
//     return valor1 + valor2
// }
// console.log('O resultado da soma é: ',resultado)

// ---------------------------------------------------------------------

// let id = (prompt("Digite a sua idade: "));
// let ano1 = 2025;
// let result = IdadeAtual(id, ano1);
// let result2 = Idade(result, ano1)

// function IdadeAtual(){
//     return ano1 - id;
// }

// alert("O seu ano de nascimento é: " + result + " E a sua idade é: " + result2);

// function Idade(){
//     return ano1 - result
// }

// -----------------------------------------------------------------------------

// let valor = parseFloat(prompt("Digite o seu valor: "))
// const Desconto = 0.15
// let vr = AplicarDesconto(valor, Desconto)

// function AplicarDesconto(){
//     return (valor * Desconto) - valor
// }
// console.log("O resultado do seu Desconto é: ",vr)

// -----------------------------------------------------------------------------------

// let v1 = parseFloat(prompt('valor 1: '))
// let v2 = parseFloat(prompt('valor 2: '))

// let div = divisao(v1, v2)

// function divisao(){
//     return v1/v2
// }
// alert("VAI TOMAR NO CU PORRA")
// console.log('resultado da divisão:', div)

// ----------------------------------------------------------------------------------------------

// let distancia = parseFloat(prompt("Qual a sua distância em KM?: "))
// let combustivel = parseFloat(prompt("Qual a quantidade em litros gastos?: "))
// let media = resultados(distancia, combustivel)

// function resultados(){
//     return (distancia + combustivel) / 2
// }
// console.log("O resultado é: ", media)

// -----------------------------------------------------------------------------------------------------

// let vt = parseFloat(prompt("Qual o valor total do produto? "))
// let vd = parseFloat(prompt("Qual o valor com o desconto? "))
// let resultado = ValorFinal (vt, vd)

// function ValorFinal(){
//     return (vd / vt) * 100
// }
// console.log("O porcentagem do produto é: ",resultado, " % ")

// --------------------------------------------------------------------------------------------------------------

// let A = 10
// let B = 20
// let C = ABC(A, B)

// function ABC(){
//     return A, B
// }
// console.log("O valor de A é: ",A, "e o valor de B é:",B)

// ------------------------------------------------------------------------------------------------

// let X = parseFloat(prompt("Digite o valor de X: "))
// let Y = parseFloat(prompt("Digite o valor de Y: "))
// let valor = valores(X,Y)

// function valores(){
//     return 
// }
// console.log('')
// -----------------------------------------------------------------------------------------------

let Peso = parseFloat(prompt("Qual o seu peso? "))
let Altura = parseFloat(prompt("Qual a sua altura? "))
let Nome = parseFloat(prompt("Qual o seu nome? "))
let Idade = parseFloat(prompt("Qual a sua idade? "))
let Dados = IMC(Peso, Altura, Nome, Idade)

function IMC(){
    return Peso / (Altura^2)
}
console.log("O seu IMC é: ", Dados)
console.log(" O seu peso é: ", Peso)
console.log("A sua altura é: ", Altura)
console.log("O seu nome é: ", Nome)
console.log("A sua idade é: ", Idade)


