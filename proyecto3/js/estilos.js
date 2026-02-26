/*
investigacion: Area de un circulo = pi **r^2
*/

function calculo(R){
return Math.PI * R ** 2;

}

/*//prueba unitaria1
console.log("hola desde estilo.js");*/

function calcularArea(){
 let = radio = document.getElementById ("radio").value;
 let resultado= document.getElementById ("resultado");
 let Area =calculo(radio);

if (radio <= 0) {
    resultado.innerText = `el radio no puede ser menor o igual a cero`;
}else{
    let Area =calculo(radio);
    resultado.innerText=`El Área del Círculo es: ${Area}`;
}

//prueba unitaria
/*let pruebaFuncionCalculo = calculo(3)
console.log(pruebaFuncionCalculo)*/
}