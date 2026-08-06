let indice = 0;
let puntos = 0;

const mensaje = document.getElementById("mensaje");
const inicio = document.getElementById("inicio");
const juego = document.getElementById("juego");
const pregunta = document.getElementById("pregunta");
const imagen = document.getElementById("imagenPregunta");
const opciones = document.getElementById("opciones");
const marcador = document.getElementById("puntos");

document.getElementById("empezar").addEventListener("click", () => {

    inicio.style.display = "none";
    juego.style.display = "block";

    mostrarPregunta();

});

function mostrarPregunta(){

    const actual = preguntas[indice];

    pregunta.textContent = actual.pregunta;

    imagen.src = actual.imagen;
    imagen.style.display = "block";

    opciones.innerHTML = "";

    actual.opciones.forEach((texto,i)=>{

        const boton = document.createElement("button");

        boton.textContent = texto;

    boton.onclick = () => {

    if(i === actual.correcta){

        puntos++;
        marcador.textContent = puntos;

        mensaje.className = "correcto";
        mensaje.innerHTML = "✅ ¡Correcto!";

    }else{

        mensaje.className = "incorrecto";
        mensaje.innerHTML = "❌ Incorrecto.<br>La respuesta correcta era: <b>" + actual.opciones[actual.correcta] + "</b>";

    }

    // Espera 2 segundos antes de pasar a la siguiente pregunta
    setTimeout(() => {

        mensaje.innerHTML = "";

        indice++;

        if(indice < preguntas.length){
            mostrarPregunta();
        }else{
            terminarJuego();
        }

    }, 2000);

};

        opciones.appendChild(boton);

    });

}

function terminarJuego(){

    juego.innerHTML = `
        <h1>🎉 Juego terminado</h1>
        <h2>Tu puntaje fue ${puntos} de ${preguntas.length}</h2>
        <button onclick="location.reload()">Jugar otra vez</button>
    `;

}