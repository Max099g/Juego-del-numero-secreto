let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
let intentos = 1;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
     asignarTextoElemento ('p', `Acertaste el numero en ${intentos} ${intentos===1 ? 'vez' : 'veces' }`);
        document.getElementById ('reiniciar').removeAttribute ('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) { 
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    valorCaja = document.querySelector('#valorUsuario').value= '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(listaNumerosSorteados);

    //si lla se sortearon todos los numeros se cierra el juego 

    if (listaNumerosSorteados.length == numeroMaximo ){
        asignarTextoElemento ('p', 'ya se sortearon todos los numeros');
    }else{ 
           
     if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        //este if/else sirve para agregar el numero secreto al array 
     } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
     }

     } 
    //si numero generado esta incluido se hace algo, si no otra cosa 
}
function condicionesIniciales ( ) {
asignarTextoElemento('h1','Juego del número secreto!');
asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1
}

function reiniciarJuego() {       // funct to chalenge 
    limpiarCaja();
    condicionesIniciales();
    generarNumeroSecreto ();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');


}
//primer elemento de un array es 0
condicionesIniciales();