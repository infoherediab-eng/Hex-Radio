const tituloCancion = document.querySelector('.reproductor-musica h1');
const nombreArtista = document.querySelector('.reproductor-musica p');

const progreso = document.getElementById('progreso');
const cancion = document.getElementById('cancion');

const iconoControl = document.getElementById('iconoControl');

const botonReproducirPausar = document.querySelector('.boton-reproducir-pausar');
const botonAtras = document.querySelector('.atras');
const botonAdelante = document.querySelector('.adelante');

const canciones = [
    {
        titulo: 'Cono & Ket',
        nombre: 'HEX',
        fuente: 'music/Cono & Ket.wav'
    },
    {
        titulo: 'Djuanna',
        nombre: 'HEX',
        fuente: 'music/Djuanna.wav'
    },
    {
        titulo: 'Fede Daiup',
        nombre: 'HEX',
        fuente: 'music/Fede Daiup.wav'
    },
    {
        titulo: 'Koven',
        nombre: 'HEX',
        fuente: 'music/Koven.wav'
    },
    {
        titulo: 'Maia Adros',
        nombre: 'HEX',
        fuente: 'music/Maia Adros.wav'
    },
    {
        titulo: 'Marti Death',
        nombre: 'HEX',
        fuente: 'music/Marti Death.wav'
    },
    {
        titulo: 'Octa Octa',
        nombre: 'HEX',
        fuente: 'music/Octa Octa.wav'
    },
    {
        titulo: 'Uma Scheffer',
        nombre: 'HEX',
        fuente: 'music/Uma Scheffer.wav'
    }
];

let indiceCancionActual = 0;

function actualizarInfoCancion(){
    tituloCancion.textContent = canciones[indiceCancionActual].titulo;
    nombreArtista.textContent = canciones[indiceCancionActual].nombre;
    cancion.src = canciones[indiceCancionActual].fuente;
    cancion.load();
    progreso.value = 0;
}

function reproducirPausar(){
    if(cancion.paused){
        reproducirCancion();
    } else {
        pausarCancion();
    }
}

function reproducirCancion(){
    cancion.play();

    iconoControl.classList.add('bi-pause-fill');
    iconoControl.classList.remove('bi-play-fill');
}

function pausarCancion(){
    cancion.pause();

    iconoControl.classList.remove('bi-pause-fill');
    iconoControl.classList.add('bi-play-fill');
}

botonReproducirPausar.addEventListener('click', reproducirPausar);

cancion.addEventListener('loadedmetadata', function(){
    progreso.max = cancion.duration;
});

cancion.addEventListener('timeupdate', function(){
    if(!cancion.paused){
        progreso.value = cancion.currentTime;
    }
});

progreso.addEventListener('input', function(){
    cancion.currentTime = progreso.value;
});

botonAdelante.addEventListener('click', function(){
    indiceCancionActual = (indiceCancionActual + 1) % canciones.length;

    actualizarInfoCancion();
    reproducirCancion();
});

botonAtras.addEventListener('click', function(){
    indiceCancionActual = (indiceCancionActual - 1 + canciones.length) % canciones.length;

    actualizarInfoCancion();
    reproducirCancion();

});

actualizarInfoCancion();