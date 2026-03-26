/*
   Nombre del proyecto: ciclos
   Autor: Juan Fernando Toro
   Entidad: SENA


let clientes = ["Pedro", "Laura","German"];
let cliente ="Pedro";

for(let i=0;i <clientes.length;i++){
    console.log(clientes[i])
}

 
let empleados = ["Juan", "Maria", "Laura"]
let horasTrabajadas = [69,45,3]
let costoPorHora = [14000, 13000,500000]

let resultado=[];

for(let i=0; i < empleados.length; i++){
    resultado[i]=horasTrabajadas[i] * costoPorHora[i];
}

for(let i = 0; resultado.length ; i++){
console.log(`El empleado ${empleados[i]} trabajo ${horasTrabajadas[i]}
horas para un total de $${resultado[i].toLocaleString()}`)
}
*/
const recuperarDatos = () => {
  let cantidad = Number(document.getElementById("cantidad").value);
  calcularNotas(cantidad);
};

const calcularNotas = (cantidad) => {
  let contenedor = document.getElementById("contenedor");

  contenedor.innerHTML = ""; // LIMPIAR

  let i = 1;
  while (i <= cantidad) {
    contenedor.innerHTML += `<input id="nota${i}" placeholder="Ingrese nota ${i}" /><br>`;
    i++;
  }
};

const calcularPromedio = () => {
  let cantidad = Number(document.getElementById("cantidad").value);

  let suma = 0;
  for (let i = 1; i <= cantidad; i++) {
    suma += Number(document.getElementById(`nota${i}`).value);
  }

  let promedio = suma / cantidad;

  document.getElementById("resultado").innerHTML =
    `El promedio es: ${promedio}`;
};