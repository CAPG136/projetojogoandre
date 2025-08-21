let offsetX = 0;
let offsetY = 0;
const speed = 4;

const sonic = document.getElementById('sonic'); 
const imgSonicParado = "imgs/sonic_parado.png"; 
const imgSonicCorrendo = "imgs/sonic_correndo.png"; 
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

window.addEventListener("keydown", (event) => {
    if (event.key in keys) {
        keys[event.key] = true;
    }
});

window.addEventListener("keyup", (event) => {
    if (event.key in keys) {
        keys[event.key] = false;
    }
});

function gameLoop() {
    if (keys.ArrowLeft) offsetX += speed;
    if (keys.ArrowRight) offsetX -= speed;

    const game = document.getElementById("game");
    game.style.backgroundPosition = `${offsetX}px ${offsetY}px`;

 
    if (keys.ArrowRight) { 
        sonic.src = imgSonicCorrendo; 
        sonic.style.transform = 'scaleX(1)';
    } else if (keys.ArrowLeft) { 
        sonic.src = imgSonicCorrendo; 
        sonic.style.transform = 'scaleX(-1)'; 
    } else { 
        sonic.src = imgSonicParado; 
    } 

    requestAnimationFrame(gameLoop);
}
gameLoop();