
let NumeroSecreto;
let intento;
let listaNumerosSorteados = [];
let numMaximo = 10;

function asignarTextoHTML (etiqueta, texto){
    let elementoHTML = document.querySelector(etiqueta);
    elementoHTML.innerHTML = texto;
    return;
}

function ValorDeUsuario(){
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    if(numeroUsuario === NumeroSecreto){
        asignarTextoHTML("p", `Felicidades acertaste el número en ${intento} ${(intento == 1)?"intento":"intentos"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else{
        if (numeroUsuario > NumeroSecreto){
            asignarTextoHTML("p", "El numero secreto es menor");
        }else{
            asignarTextoHTML("p","El numero secreto es mayor");
        }
        intento++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function asignarNumeroSecreto() {
    let numGenerado = Math.floor(Math.random()*numMaximo)+1;
    
    console.log(listaNumerosSorteados);
    console.log(numGenerado);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numMaximo){
        asignarTextoHTML("p","Ya se sortearón todos los números posibles");
    }else{
        // Si el numero generado esta en la lista yo hago algo, sino..
        if (listaNumerosSorteados.includes(numGenerado)){
            return asignarNumeroSecreto();
        }else {
            listaNumerosSorteados.push(numGenerado);
            return numGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoHTML("h1","Juego adivina el número :)");
    asignarTextoHTML("p",`Escribe un número del 1 al ${numMaximo}`);
    NumeroSecreto = asignarNumeroSecreto();
    intento = 1;
}

function reiniciarJuego() {
    //Limpiar caja
    limpiarCaja();
    //Reiniciamos mensajes iniciales, Numero secreto y los intentos
    condicionesIniciales();
    //Bloqueamos de nuevo el boton
    document.querySelector("#reiniciar").setAttribute("disabled", true);
}

condicionesIniciales();