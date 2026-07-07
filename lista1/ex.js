let celcius = 10;
const fahrenheit = celcius * 1.8 + 32;

console.log(`a temperatura em celcius é: ${celcius}`);
console.log(`a temperaturaem fahrenheit é: ${fahrenheit}`);

let base = 5;
let altura = 10;
const area = base * altura;
const Pe = (base + altura) * 2;

console.log(`a area do retangulo é: ${area}`);
console.log(`e o perimetro é: ${Pe}`);

let num = 8;
let status = num % 2 === 0 ?" par" : "impar";

console.log(`o numero ${num} é ${status}`);

let linha = "";
for (let i = 1; i <= 7; i++) {
  linha += "#";
  console.log(linha);
}

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

const readline = require('readline-sync');

let numero = parseInt(readline.question("Digite um numero para a contagem regressiva: "));

for (let i = numero; i >= 1; i--) {
  console.log(i);
}
console.log("Fim!");

let soma = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    soma += i;
  }
}

console.log("A soma dos números pares de 1 a 50 é:", soma);

function min(a, b) {
  if (a < b) {
    return a;
  } else {
    return b;
  }
}

const minArrow = (a, b) => a < b ? a : b;

function contarLetra(texto, letra) {
  let contador = 0;
  
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === letra) {
      contador++;
    }
  }
  
  return contador;
}

console.log(contarLetra("banana", "a"));

function podeVotar(idade) {
  return inputIdade >= 16;
}

let inputIdade = 17; 

if (podeVotar(inputIdade)) {
  console.log("Você já tem idade para votar!");
} else {
  console.log("Você ainda não pode votar.");
}

function calcular(a, b, operacao) {
  return operacao(a, b);
}

const soma2 = calcular(10, 5, (x, y) => x + y);
const subtracao = calcular(10, 5, (x, y) => x - y);
const multiplicacao = calcular(10, 5, (x, y) => x * y);

console.log("Soma:", soma);
console.log("Subtração:", subtracao);      
console.log("Multiplicação:", multiplicacao); 


function range(inicio, fim) {
  let resultado = [];
  for (let i = inicio; i <= fim; i++) {
    resultado.push(i);
  }
  return resultado;
}

function soma3(array) {
  let total = 0;
  for (let i = 0; i < array.length; i++) {
    total += array[i];
  }
  return total;
}

console.log(soma(range(1, 10))); 

function reverter(array) {
  let novoArray = [];
  for (let i = array.length - 1; i >= 0; i--) {
    novoArray.push(array[i]);
  }
  return novoArray;
}

console.log(reverter([1, 2, 3, 4, 5])); 


const produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 150 },
  { id: 2, nome: "Mouse Gamer", preco: 80 },
  { id: 3, nome: "Monitor 24'", preco: 700 },
  { id: 4, nome: "Mousepad", preco: 40 },
  { id: 5, nome: "Fone de Ouvido", preco: 120 }
];

const produtoId3 = produtos.find(p => p.id === 3);
console.log("Produto ID 3:", produtoId3);

const produtosCaros = produtos.filter(p => p.preco > 100);
console.log("Produtos acima de 100:", produtosCaros);

const nomesProdutos = produtos.map(p => p.nome);
console.log("Nomes dos produtos:", nomesProdutos);

console.log("--- Lista de Produtos Formatada ---");
produtos.forEach(p => {
  console.log(`Produto: ${p.nome} | Preço: R$ ${p.preco.toFixed(2)}`);
});
