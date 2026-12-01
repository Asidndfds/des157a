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

    const gameData = {
        lefthand: ['lefthand0.svg', 'lefthand1.svg', 'lefthand2.svg', 
            'lefthand3.svg', 'lefthand4.svg', 'lefthand5.svg'],
        righthand: ['righthand0.svg', 'righthand1.svg', 'righthand2.svg', 
            'righthand3.svg', 'righthand4.svg', 'righthand5.svg'],
        scenes: {
            bedscene: ['60+bedscene.png', '20+bedscene.png', '0bedscene.png'],
            deskscene: ['90+deskscene.png','60+deskscene.png', '30+deskscene.png','0deskscene.png'],
            bathroomscene: ['150+bathroomscene.png', '90+bathroomscene.png', '60+bathroomscene.png', '0bathroomscene.png'],
        },
        results: {
            bedscene: ['bedplayer1.png', 'bedplayer2.png'],
            deskscene: ['deskplayer1.png', 'deskplayer2.png'],
            bathroomscene: ['toiletplayer1.png', 'toiletplayer2.png'],
        },
        rule: 'rule.png',
        score: [0, 0],
        pull1: 0,
        pull2: 0,
        pullSum: 0,
        index: 0,
        gameEnd: [60, 90, 150]
};

    startGame.addEventListener('click', function(){
        gameData.index = Math.round(Math.random());
        console.log(gameData.index);
        gameControl.innerHTML = '<h2>The Game Has Started</h2>';
        gameControl.innerHTML += '<button id="quit"> Wanna Quit? </button>';

        document.querySelector('#quit').addEventListener('click', function(){
            location.reload();
        });
        //console.log('set up the turn');
        setUpTurn();
    });

    function setUpTurn(){
        game.innerHTML = `<p>Roll the dice for ${gameData.players[gameData.index]}</p>`;
        actionArea.innerHTML = '<button id="roll">Pull the hair</button>';
        document.querySelector('#roll').addEventListener('click', function(){

            //console.log('Pull hair');
            throwDice();
            
        });
    };

    function throwDice(){
        actionArea.innerHTML = '';
        gameData.roll1 = Math.floor(Math.random()*6) + 1;
        gameData.roll2 = Math.floor(Math.random()*6) + 1;
        game.innerHTML = `<p>Roll the dice for the ${gameData.players[gameData.index]}</p>`;
        game.innerHTML += `<img src="images/${gameData.dice[gameData.roll1-1]}"> <img src="images/${gameData.dice[gameData.roll2-1]}">`;
        gameData.rollSum = gameData.roll1 + gameData.roll2;
        //console.log(`${gameData.roll1}${gameData.roll2}`);
        if(gameData.rollSum === 2){
            game.innerHTML += '<p>Oh no, Snake eyes!</p>';
            //termary operator changes players:
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            //console.log('SNAKE EYES!');
            setTimeout(setUpTurn, 2000);
        } else if (gameData.roll1 === 1 || gameData.roll2 === 1){
            //console.log('One of your two dice rolled a 1');
            //termary operator changes players:
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            game.innerHTML += `<p>Sorry, one of your rolls was a one, switching to player ${gameData.players[gameData.index]}</p>`;
            setTimeout(setUpTurn, 2000);
        } else {
            //console.log('neither die was 1, game continues.');
            gameData.score[gameData.index] = gameData.score[gameData.index] + gameData.rollSum;
            
            actionArea.innerHTML='<button id="rollagain">Roll again</button> or <button id="pass">Pass</button>';
            document.querySelector('#rollagain').addEventListener('click', function(){
                throwDice();
            });
            document.querySelector('#pass').addEventListener('click', function(){
                gameData.index ? (gameData.index = 0) : (gameData.index = 1);
                setUpTurn();
            });
        }
        checkWinningCondition();
    };

    function checkWinningCondition(){
        if(gameData.score[gameData.index] > gameData.gameEnd){
            score.innerHTML = `<h2>${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} points!</h2>`;
            actionArea.innerHTML = '';
            document.querySelector('#quit').innerHTML = 'Start a New Game?';
        }else {
            //show the current score
            showCurrentScore();
        }
    }

    function showCurrentScore(){
        score.innerHTML = `<p>The score is currently <strong>${gameData.players[0]}: ${gameData.score[0]}</strong> and <strong>${gameData.players[1]}: ${gameData.score[1]}</strong></p>`;
    }

}());