//JSON BASE DE DATOS
const paquetes={
    basico:{
        nombre: "Paquete Básico",
        precio: 500000,
        servicio: ["sonido", "Decoracion Básica"]

    },
    medio: {
        nombre: "Paquete Medio",
        precio: 1000000,
        servicio: ["sonido", "Decoracion Básica","DJ"] 
    },
    premium: {
        nombre: "Paquete Premium",
        precio: 2000000,
        servicio: ["sonido", "Decoracion Básica","DJ", "fotografía y video profesional"]

}

}

const logoBase64= "data:image/png;base64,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"

const recuperarDatos=()=>{
let cliente = document.getElementById("cliente").value
let evento = document.getElementById("evento").value
let paquete = document.getElementById("paquete").value

procesarCotizacion(cliente,evento,paquete)

}

const procesarCotizacion=(cliente,evento,paquete)=>{
let datosPaquete = paquetes[paquete]
let subtotal = datosPaquete.precio
let iva =subtotal * 0.19
let total =subtotal + iva


let numero = generarNumero()
let fecha = obtenerFecha()

generarPdf(cliente,evento,datosPaquete,subtotal,iva,total,numero,fecha)

}

const generarNumero=()=>{
    return `COT-${Math.floor (Math.random()*10000)}`
}

const obtenerFecha=()=>{
    return new Date().toLocaleDateString()
}

const generarPdf=(cliente,evento,datosPaquete,subtotal,iva,total,numero,fecha)=>{
    
    const {jsPDF} = window.jspdf
    const doc = new jsPDF()
    console.log(evento, datosPaquete, total, iva)

//LOGO
    doc.addImage(logoBase64, "PNG", 150,10,40,20)
    doc.save(`Cotización_${numero}.pdf`)
}
