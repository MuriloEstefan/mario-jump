const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const clouds = document.querySelector('.clouds');

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {

         mario.classList.remove('jump');

    }, 500);

}

//pontuação/Score
const scoreElement = document.querySelector('.score');
let score = 0;
let scoreInterval;

scoreInterval = setInterval(() => {
    score++;
    scoreElement.textContent =`Score: ${score}`;

}, 100) //aumenta 1 ponto a cada 100ms

//loop do game, set interval recebe dois parametros, uma funcao e o tempo em ms
//essa funcao por exemplo recebe ((funcao, 10ms))
//em que na vdd a funcao é vazia, mas a cada 10ms ela é executada
const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
    const cloudsPosition = clouds.offsetLeft;

   
    console.log(`Posição da nuvem: ${cloudsPosition}`);


    if(pipePosition <= 120 && pipePosition > 0 && marioPosition < 100) {

        pipe.style.animation = 'none'; 
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none'; 
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './images/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clouds.style.animation = 'none';
        clouds.style.right = `${window.innerWidth - cloudsPosition - clouds.offsetWidth}px`;

        
        

        clearInterval(loop);
        clearInterval(scoreInterval); //para o incremento de score
    }
    
}, 10);

document.addEventListener('keydown', jump);

