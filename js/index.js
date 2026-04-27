//crear los elementos JS que enlazan con los elementos HTML
const btnGenerar = document.querySelector("#btnGenerar");
const txtTexto = document.querySelector("#txtTexto");
const txtPalabra = document.querySelector("#txtPalabra");
let miTexto = "";

function realizarAccion(e){
    e.preventDefault(); //evitar que se recarge la pagina al presionar el boton
    miTexto = txtTexto.value; //obtener el valor ingresado por ussuario
    console.log("la primer letra es: " + miTexto[0]);
    console.log("la segunda letra es: " + miTexto[1]);
    let largo = miTexto.length;
    console.log ("El texto tiene: " + largo + "caracteres");
    console.log ("El último caracter es: " + miTexto[largo-1])
}
function generarCaracteres(e){
    e,preventDefault();
    miTexto = txtTexto.value
    console.log("Los caracteres del texto: " + miTexto + " son: ");
    for (let i = 0; i < miTexto.length; i++) {
        console.log(miTexto[i]);
    }
}
function extraerDosLetras(e){
    e,preventDefault();
    miTexto = txtTexto.value;
    console.log(miTexto.slice(0,2));
    console.log(miTexto.slice(1,3));
    console.log(miTexto.slice(2,4));
    console.log(miTexto.slice(3,5));
}
function contarPalabras(e){
    e.preventDefault();
    miTexto = txtTexto.value;
    let palabraBuscar = txtPalabra.value;
    let letras = ""
    let contar = 0; //para contar las veces que encuentra la palabra
    for (let i = 0; i < miTexto.length; i++) {
        letras=miTexto.slice(i,i+palabraBuscar.length);
        if(letras == palabraBuscar){
            contar++;//aumenta cada vez que se encuentra la palabra
        }
    }
    console.log("La aparece :" + contar + " veces ");
}

//asignar los eventos y las funciones que se activaran con esos eventos
btnGenerar.addEventListener("click",contarPalabras);