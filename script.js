let isMusicPlaying = false;

function openSite() {
    const curtain = document.getElementById('welcome-overlay');
    const track = document.getElementById('eid-song');
    const disc = document.getElementById('vinyl');
    const ctrlBtn = document.getElementById('audio-control-btn');

    // 1. Fait disparaître le rideau d'accueil
    curtain.classList.add('hide-overlay');

    // 2. Démarre l'audio immédiatement (Accepté par le navigateur grâce au clic)
    track.play().then(() => {
        isMusicPlaying = true;
        disc.style.animationPlayState = 'running'; // Le vinyle se met à tourner
        ctrlBtn.classList.add('playing-neon');
    }).catch(err => {
        console.log("Lecture auto bloquée ou fichier audio manquant.", err);
    });
}

function toggleMusic() {
    const track = document.getElementById('eid-song');
    const disc = document.getElementById('vinyl');
    const ctrlBtn = document.getElementById('audio-control-btn');

    if (!isMusicPlaying) {
        track.play();
        isMusicPlaying = true;
        disc.style.animationPlayState = 'running';
        ctrlBtn.innerText = "Couper le son 🔇";
        ctrlBtn.classList.add('playing-neon');
    } else {
        track.pause();
        isMusicPlaying = false;
        disc.style.animationPlayState = 'paused'; // Le disque s'arrête
        ctrlBtn.innerText = "Activer la Musique 🎵";
        ctrlBtn.classList.remove('playing-neon');
    }
}