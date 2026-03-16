let contenido = document.getElementById("contenido");

let btnInicio = document.getElementById("btnInicio");
let btnCalculadora = document.getElementById("btnCalculadora");
let btnPromedio = document.getElementById("btnPromedio");
let btnParImpar = document.getElementById("btnParImpar");

// INICIO -----------------------------------------------
btnInicio.addEventListener("click", function(){

contenido.innerHTML = `
<h3>Inicio</h3>
<p>Bienvenido al mini sistema desarrollado con JavaScript.</p>
`;

});


// CALCULADORA -----------------------------------------
btnCalculadora.addEventListener("click", function(){

contenido.innerHTML = `
<h3>Calculadora</h3>

<input type="number" id="n1" placeholder="Número 1"><br>
<input type="number" id="n2" placeholder="Número 2"><br><br>

<button id="sumar">Sumar</button>

<p id="resultado"></p>
`;

let boton = document.getElementById("sumar");

boton.addEventListener("click", function(){

let a = Number(document.getElementById("n1").value);
let b = Number(document.getElementById("n2").value);

let r = a + b;

document.getElementById("resultado").textContent =
"Resultado: " + r;

});

});
// PROMEDIO -----------------------------------------
btnPromedio.addEventListener("click", function(){

contenido.innerHTML = `
<h3>Promedio de Notas</h3>

<input type="number" id="nota1" placeholder="Nota 1"><br>
<input type="number" id="nota2" placeholder="Nota 2"><br><br>

<button id="calcular">Calcular</button>

<p id="resultado"></p>
`;

let boton = document.getElementById("calcular");

boton.addEventListener("click", function(){

let n1 = Number(document.getElementById("nota1").value);
let n2 = Number(document.getElementById("nota2").value);

let promedio = (n1 + n2)/2;

document.getElementById("resultado").textContent =
"Promedio: " + promedio;

});

});
// PAR O IMPAR ---------------------------------------------------------
btnParImpar.addEventListener("click", function(){

contenido.innerHTML = `
<h3>Número Par o Impar</h3>

<input type="number" id="numero" placeholder="Ingrese número">

<br><br>

<button id="verificar">Verificar</button>

<p id="resultado"></p>
`;

let boton = document.getElementById("verificar");

boton.addEventListener("click", function(){

let numero = Number(document.getElementById("numero").value);

if(numero % 2 === 0){
document.getElementById("resultado").textContent =
"El número es PAR";
}
else{
document.getElementById("resultado").textContent =
"El número es IMPAR";
}

});

});