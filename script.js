document.addEventListener("DOMContentLoaded", () => {
    // Intentar reproducir el sonido al cargar el sistema
    reproducirSonidoYape();

    // Respaldo: los navegadores exigen un clic del usuario para permitir sonidos.
    // Al tocar cualquier parte de la pantalla de carga, sonará si fue bloqueado al inicio.
    document.getElementById("screen-1").addEventListener("click", () => {
        reproducirSonidoYape();
    });

    // Simular tiempo de carga del Splash (Pantalla 1 -> Pantalla 2)
    setTimeout(() => {
        nextScreen(2);
        // Volver a forzar el sonido al cambiar de pantalla
        reproducirSonidoYape();
    }, 2500); 
});

function reproducirSonidoYape() {
    const audio = document.getElementById("yape-audio");
    if (audio) {
        audio.currentTime = 0; // Reinicia el audio a cero por si se vuelve a llamar
        audio.play().catch(error => {
            console.log("Audio en espera de interacción de usuario.");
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

// CORREGIDO: No abre app externa, solo salta al paso final
function confirmarAsistencia() {
    nextScreen(7);
}