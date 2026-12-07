(function(){
    'use strict'
    console.log('reading JS');

    //btns for two players
    const score1 = document.querySelector('#score1');
    const score2 = document.querySelector('#score2');
    const pullBtn1 = document.querySelector('#pull-btn1');
    const passBtn1 = document.querySelector('#pass-btn1');
    const pullBtn2 = document.querySelector('#pull-btn2');
    const passBtn2 = document.querySelector('#pass-btn2');

    //images shared in the middle
    const leftHand = document.querySelector('#lefthand');
    const rightHand = document.querySelector('#righthand');

    //right top buttons
    const questionBtn = document.querySelector('#question-btn');
    const sceneBtn = document.querySelector('#scene-btn');
    const soundBtn = document.querySelector('#soundOn');
    const restartBtn = document.querySelector('#restart-btn');
    const exitBtn = document.querySelector('#exit-btn');

    const message = document.querySelector('#message');
    const hands = document.querySelector('.hands');

    const scores = [score1, score2];
    const pullBtns = [pullBtn1, pullBtn2];
    const passBtns = [passBtn1, passBtn2];

    const gameData = {
        scenes: {
            bedscene: ['60+bedscene.png', '20+bedscene.png', '0bedscene.png'],
            deskscene: ['90+deskscene.png','60+deskscene.png', '30+deskscene.png','0deskscene.png'],
            bathroomscene: ['150+bathroomscene.png', '90+bathroomscene.png', '60+bathroomscene.png', '0bathroomscene.png']
        },
        results: {
            bedscene: ['bedplayer1.png', 'bedplayer2.png'],
            deskscene: ['deskplayer1.png', 'deskplayer2.png'],
            bathroomscene: ['toiletplayer1.png', 'toiletplayer2.png']
        },
        allhairs: {bedscene: 60, deskscene: 90, bathroomscene: 150},
        sceneNames: ['bedscene', 'deskscene', 'bathroomscene'],
        scene: 'deskscene',
        score: [0, 0],
        remaining: 90,
        pullSum: 0,
        index: 0,
        soundOn: true,
        gameEnd: false
        };

    const pluck = new Audio('sounds/pluck.mp3');

    function showHands(l, r){
        leftHand.src = `images/lefthand${l}.svg`;
        rightHand.src = `images/righthand${r}.svg`;
    }

    function changeScene(){
        const backgrounds = gameData.scenes[gameData.scene];
        const lastIndex = backgrounds.length - 1;
        let background;
        if (gameData.remaining ===0){
            background = backgrounds[lastIndex];
        }else{
            background = backgrounds[lastIndex -1];
            for (let i = 0; i < lastIndex; i++){
                if (gameData.remaining >= parseInt(backgrounds[i])){
                    background = backgrounds[i];
                    break;
                }
            }
        }
        
        document.body.style.backgroundImage = `url('images/${background}')`;
    }

    function moveHands(){
        if (gameData.gameEnd){
            hands.classList.remove('to-player1');
            hands.classList.remove('to-player2');
        }else if (gameData.index === 0) {
            hands.classList.add('to-player1');
            hands.classList.remove('to-player2');
        } else {
            hands.classList.add('to-player2');
            hands.classList.remove('to-player1');
        }
    }

    function activePlayerBtn(){
        scores[0].textContent = gameData.score[0];
        scores[1].textContent = gameData.score[1];
        for (let i=0; i<2; i++){
            const active = (i === gameData.index) && !gameData.gameEnd;
            pullBtns[i].disabled = !active;
            passBtns[i].disabled = !active;
        }
        moveHands();
    }

    function startGame(){
        document.body.className = gameData.scene;
        gameData.score = [0, 0];
        gameData.remaining = gameData.allhairs[gameData.scene];
        gameData.index = Math.round(Math.random());
        gameData.gameEnd = false;
        message.textContent = '';
        showHands(0, 0);
        changeScene();
        activePlayerBtn();
    }
    
    function switchTurn(){
        gameData.index = 1 - gameData.index;
    }

    function pull(){
        if (gameData.gameEnd) 
            return;
        if (gameData.soundOn) {
            pluck.currentTime = 0;
            pluck.play();
        }

        let left = Math.floor(Math.random()*6);
        let right = Math.floor(Math.random()*6);
        left = Math.min(left, gameData.remaining);
        right = Math.min(right, gameData.remaining - left);
        showHands(left, right);

        const i = gameData.index;
        gameData.score[i] += left + right;
        gameData.remaining -= left + right;

        let msg = '';
        if (left === 0 && right === 0){
            gameData.score[i] = 0;
            msg = `Sorry, player ${i+1} pulled 0 hair and lost all their hair...`;
            switchTurn();
        } else if (left === 0 || right === 0){
            msg = `0 hair in one hand. Switch to Player ${2-i}!`
            switchTurn();
        }
        message.textContent = msg;

        changeScene();
        if (gameData.remaining === 0){
            checkWinningCondition();
        } else {
            activePlayerBtn();
        }
    }

    function pass(){
        if (gameData.gameEnd)
            return;
        switchTurn();
        message.textContent = '';
        activePlayerBtn();
    }

    function checkWinningCondition(){
        gameData.gameEnd = true;
        const a = gameData.score[0];
        const b = gameData.score[1];
        const text = '<h2 class="gameover">Game over</h2>';
        const restartText = "<p>Press the restart button to play again.</p>";
        if (a === b){
            message.innerHTML =`<p>A tie at ${a} strands!</p>` + text + restartText;
        } else {
            let winner;
            if (a > b){
                winner = 0;
            } else {
                winner = 1;
            }
            const img = gameData.results[gameData.scene][winner];
            message.innerHTML = `<img src="images/${img}" alt="Player ${winner +1} result" width="300">` + text + restartText;
        }
        activePlayerBtn();
    }

//buttons
    pullBtn1.addEventListener('click', pull);
    pullBtn2.addEventListener('click', pull);
    passBtn1.addEventListener('click', pass);
    passBtn2.addEventListener('click', pass);

    restartBtn.addEventListener('click', startGame);

    sceneBtn.addEventListener('click', function(){
        if (gameData.scene === 'bedscene'){
            gameData.scene = 'deskscene';
        } else if (gameData.scene === 'deskscene'){
            gameData.scene = 'bathroomscene';
        } else {
            gameData.scene = 'bedscene';
        }
        startGame();
    });

    soundBtn.addEventListener('click', function(){
        const soundImg = soundBtn.querySelector('img');
        if (gameData.soundOn){
            gameData.soundOn = false;
            soundImg.src = 'images/nosoundbtn.svg';
        } else {
            gameData.soundOn = true;
            soundImg.src = 'images/soundbtn.svg';
        }
    });

    questionBtn.addEventListener('click', function(){
    if (document.querySelector('#rule-overlay'))
        return;
    const overlay = document.createElement('div');
    overlay.id = 'rule-overlay';
        overlay.innerHTML = '<img src="images/rules.png" alt="game rule">';
        overlay.addEventListener('click', function(){
            overlay.remove()
        });
        document.body.appendChild(overlay);
    });

    exitBtn.addEventListener('click', function(){
        location.href = '../../index.html';
    });
    
    startGame();
})();
