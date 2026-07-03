document.addEventListener("DOMContentLoaded", () => {
    // Respaldo: Si el usuario toca la pantalla de carga (screen-1), sonará el Yape.
    const screen1 = document.getElementById("screen-1");
    if (screen1) {
        screen1.addEventListener("click", () => {
            reproducirSonidoYape();
        });
    }

    // Simular tiempo de carga del Splash (Pantalla 1 -> Pantalla 2)
    setTimeout(() => {
        nextScreen(2);
    }, 2500); 
});

function reproducirSonidoYape() {
    const audio = document.getElementById("yape-audio");
    if (audio) {
        audio.currentTime = 0; // Reinicia el audio a cero por si se vuelve a llamar
        audio.play().catch(error => {
            console.log("El navegador bloqueó el audio. Requiere más interacción del usuario.", error);
        });
    }
}

function nextScreen(screenNumber) {
    // Esconder todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar la pantalla actual
    const currentScreen = document.getElementById(`screen-${screenNumber}`);
    if (currentScreen) {
        currentScreen.classList.add('active');
    }

    // Transición automática de procesando (Pantalla 3 -> Pantalla 4)
    if (screenNumber === 3) {
        setTimeout(() => {
            nextScreen(4);
        }, 2000); 
    }
}

// Modificado para que reproduzca el sonido de Yape al hacer clic en el botón
function confirmarAsistencia() {
    reproducirSonidoYape(); // Suena el Yape inmediatamente al dar clic
    nextScreen(7);          // Salta a la pantalla final de agradecimiento
}
