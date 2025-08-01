let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10 ;

console.log(numeroSecreto);


function asignarTexto(elemento, texto) {
let elementoHTML = document.querySelector (elemento);
elementoHTML.innerHTML = texto;
}

function verificarIntento() {
  let numeroDeUsuario = parseInt(document.getElementById ('valorDeUsuario').value);

 
  if (numeroDeUsuario === numeroSecreto) {
      asignarTexto('p',`Acertaste el numero en ${intentos} ${(intentos === 1)?'vez': 'veces'}`);
      document.getElementById('reiniciar'). removeAttribute('disabled');

  } else 
    //el usuario no acerto el numero.
    
    if (numeroDeUsuario > numeroSecreto) {
      asignarTexto('p','el numero secreto es menor');
  } else { 
      asignarTexto('p','el numero secreto es mayor');
  }
  intentos++;
  limpiarCaja();
    return;
}

function limpiarCaja () {
 let valorCaja = document.querySelector('#valorDeUsuario').value = '';
 
}


function generarNumeroSecreto () {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
  console.log (numeroGenerado);
  console.log (listaNumerosSorteados);
//si ya sortemos todos los numeros
if ( listaNumerosSorteados.length == numeroMaximo) {
  asignarTexto ('p', 'ya se sortearon todos los numeros posibles');
} else {

 
  // si el numero generado esta incluido en la lista
  if (listaNumerosSorteados.includes (numeroGenerado)) {
    return generarNumeroSecreto ();

  } else {
    listaNumerosSorteados.push (numeroGenerado);
    return numeroGenerado ; 
  }
}
}

function condicionesIniciales() {
asignarTexto('h1', 'juego del numero secreto');
asignarTexto('p', `Adivina el numero secreto entre 1 a ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}


  function reiniciarJuego (){
    // limpiar la caja.
limpiarCaja();
    // iniciar mensaje de intervalo de numeros.
    // generar el numero aleatorio.
     // inicializar el numero de intentos.
condicionesIniciales();
   // deshabilitar el boton de nuevo juego.  
document.querySelector('#reiniciar').setAttribute('disabled', true);
   
   
  }
condicionesIniciales();