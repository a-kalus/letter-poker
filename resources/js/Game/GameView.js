/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameView = function (communityStackView, handView, timeEl) {
    "use strict";
    var that = {},
        onTimeUp,
        myTimer = 0,
        numberOfPlayers = 0;

    function setStoneLabel(stoneElement, letter, letterScore) {
        stoneElement.innerHTML = letter + "<sub>" + letterScore + "</sub>";
    }

    function displayHands(hands, playerView) {

        for (var j = 0; j < hands.length; j++) {
            setStoneLabel(playerView["seat" + hands[j][0]].getElementsByClassName("playerTile")[0], hands[j][1][0], hands[j][2]);
            setStoneLabel(playerView["seat" + hands[j][0]].getElementsByClassName("playerTile")[1], hands[j][1][1], hands[j][3]);
        }

    }

    function flipStone(stoneElement, letter, letterScore) {
        setStoneLabel(stoneElement, letter, letterScore);
        stoneElement.style.visibility = "visible";
    }

    function onFlop(community, flopScore) {
        for (var i = 0; i <= 2; i++) {
            setTimeout(flipStone, (i) * 300, communityStackView[i], community[i], flopScore[i]);
        }
    }
/*
    function enableWordInput(wordInputButton) {
        wordInputButton.className = "btn btn-primary btn-lg";
    }

    function disableWordInput(wordInputButton) {
        wordInputButton.className = "btn btn-primary btn-lg disabled no-click";
    }
*/
    function onTurn(community, turnScore) {
        flipStone(communityStackView[3], community[3], turnScore);
    }

    function resetGameView(playerView, dealer) {
        for (var i = 0; i < playerView.length; i++) {
            playerView["seat" + i].getElementsByClassName("seat")[0].style.background = "var(--poker-brown)";
        }
        for (var z = 0; z < numberOfPlayers; z++) {
            playerView["seat" + z].getElementsByClassName("playerTile")[0].innerHTML = "";
            playerView["seat" + z].getElementsByClassName("playerTile")[1].innerHTML = "";
            playerView["seat" + z].getElementsByClassName("playerHand")[0].style.visibility = "visible";
        }
        for (var y = 0; y < communityStackView.length; y++) {
            communityStackView[y].style.visibility = "hidden";
        }
        for (var x = 0; x < playerView.length; x++) {
            if (x === dealer) {
                playerView["seat" + x].getElementsByClassName("dealer")[0].style.visibility = "visible";
            } else {
                playerView["seat" + x].getElementsByClassName("dealer")[0].style.visibility = "hidden";
            }
        }
    }

    function onRiver(community, riverScore) {
        flipStone(communityStackView[4], community[4], riverScore);
    }

    function onHand(playerHand, hand1Score, hand2Score) {
        setStoneLabel(handView[0], playerHand[0], hand1Score);
        setStoneLabel(handView[1], playerHand[1], hand2Score);
        //handView[0].style.background ="black";
        //handView[1].style.background ="black";
    }

    function updatePot(potView, pot) {
        potView.innerHTML = "Pot: " + pot + "$";
    }

    function spreadPlayersOnTable(numberPl, playerView) {
        if (numberPl <= 5) {
            playerView["seat1"].id = "seat9";
            playerView["seat2"].id = "seat1";
            playerView["seat4"].id = "seat2";
            playerView["seat6"].id = "seat3";
            playerView["seat8"].id = "seat4";
            playerView["seat3"].id = "seat5";
            playerView["seat5"].id = "seat6";
            playerView["seat7"].id = "seat7";
            playerView["seat9"].id = "seat8";
        } else {
            if (numberPl < 9) {
                playerView["seat4"].id = "seat3";
                playerView["seat5"].id = "seat4";
                playerView["seat6"].id = "seat5";
                playerView["seat7"].id = "seat6";
                playerView["seat8"].id = "seat7";
                playerView["seat3"].id = "seat8";
            }
        }
    }

    function initPlayers(playerView, players, chipsPerPlayer, dealer) {
        numberOfPlayers = players.length;
        spreadPlayersOnTable(numberOfPlayers, playerView);
        for (var i = 0; i < numberOfPlayers; i++) {
            playerView["seat" + i].getElementsByClassName("playername")[0].innerHTML = players[i];
            playerView["seat" + i].getElementsByClassName("playername")[0].style.visibility = "visible";
            playerView["seat" + i].getElementsByClassName("seat")[0].innerHTML = chipsPerPlayer + " $";
            playerView["seat" + i].getElementsByClassName("playerHand")[0].style.visibility = "visible";
            // console.log(playerView["seat"+i].getElementsByClassName("seat")[0]);
            //playerView["seat"+i].innerHTML = "Player " + i + "</br>" + " " + chipsPerPlayer;
            if (i === dealer) {
                playerView["seat" + i].getElementsByClassName("dealer")[0].style.visibility = "visible";
            } else {
                playerView["seat" + i].getElementsByClassName("dealer")[0].style.visibility = "hidden";
            }
        }
        for (var x = numberOfPlayers; x < playerView.length; x++) {
            playerView["seat" + x].getElementsByClassName("seat")[0].style.visibility = "hidden";
        }
    }

    function updatePlayerStack(playerView, updatedPlayerStack, currentPlayer) {
        for (var i = 0; i < playerView.length; i++) {
            if (playerView["seat" + i].id === "seat" + currentPlayer) {
                playerView["seat" + i].getElementsByClassName("seat")[0].innerHTML = updatedPlayerStack + " $";
                //playerView["seat"+i].innerHTML = "Player " + i + "</br>"+" " + updatedPlayerStack;
            }
        }
    }

    function updateActionAlert(actionView, message) {
        actionView.innerHTML = "</br>" + message + actionView.innerHTML;
    }

    function hidePlayerNames(playerView) {
        for (var i = 0; i < numberOfPlayers; i++) {
            playerView["seat" + i].getElementsByClassName("playername")[0].style.visibility = "hidden";
            playerView["seat" + i].getElementsByClassName("dealer")[0].style.visibility = "hidden";
            playerView["seat" + i].getElementsByClassName("playerHand")[0].style.visibility = "hidden";
        }
        for (var y = 0; y < communityStackView.length; y++) {
            communityStackView[y].style.visibility = "hidden";
        }
    }

    function updateCurrentPlayer(playerId, playerView, pos, raiseButton, checkButton, foldButton) {
        if (playerId === pos) {
            //startTurnTimer(timeUp);
            enableButton(raiseButton);
            enableButton(checkButton);
            enableButton(foldButton);
            //raiseButton.className = "btn btn-success btn-lg";
            //checkButton.className = "btn btn-primary btn-lg";
            //foldButton.className = "btn btn-danger btn-lg";
        } else {
            //clearTimer();
            disableButton(raiseButton);
            disableButton(checkButton);
            disableButton(foldButton);
            //raiseButton.className = "btn btn-success btn-lg disabled no-click";
            //checkButton.className += "btn btn-primary btn-lg disabled no-click";
            //foldButton.className += "btn btn-danger btn-lg disabled no-click";
        }
        for (var i = 0; i < playerView.length; i++) {
            if (playerView["seat" + i].id === "seat" + playerId) {
                playerView["seat" + i].getElementsByClassName("seat")[0].className = "seat seat-active";
            } else {
                playerView["seat" + i].getElementsByClassName("seat")[0].className = "seat";
            }
        }
    }

    function startTurnTimer(callback, startTime, hint) {
        if (myTimer != 0) {
            return;
        }
        timeEl.style.visibility = "visible"
        var time = startTime;
        myTimer = setInterval(countDown, 1000);

        function countDown() {
            var sec = time;
            if (time < 10) {
                sec = "0" + sec;
            }
            timeEl.innerHTML = hint + " 0:" + sec;
            time--;
            if (time < 0) {
                clearTimer();
                callback();

            }
        }
    }

    function clearTimer() {
        if (myTimer != 0) {
            console.log("clear" + myTimer)
            clearInterval(myTimer);
            myTimer = 0;
        }
        timeEl.style.visibility = "hidden"
    }

    function alertGameWon() {
        timeEl.innerHTML = "<span class='glyphicon glyphicon-star-empty'></span> You Win <span class='glyphicon glyphicon-star-empty'></span>";
        timeEl.className = "alert alert-warning";
        timeEl.style.visibility = "visible";
    }

    function alertGameLost() {
        var alertEl = timeEl.cloneNode(false);
        timeEl.innerHTML = "You loose...";
        timeEl.className = "alert alert-danger";
        timeEl.style.visibility = "visible";
        timeEl = alertEl;
    }

    function enableButton(button) {
        button.classList.remove("disabled");
        button.classList.remove("no-click");
    }

    function disableButton(button) {
        button.classList.add("disabled");
        button.classList.add("no-click");
    }


    function changeScreen(menuScreen, gameScreen, quitGameButton) {
        if (menuScreen.style.visibility === "hidden") {
            menuScreen.style.visibility = "visible";
        } else {
            menuScreen.style.visibility = "hidden";
        }
        if (gameScreen.style.visibility === "visible") {
            gameScreen.style.visibility = "hidden";
        } else {
            gameScreen.style.visibility = "visible";
        }
        if (quitGameButton.style.visibility === "visible") {
            quitGameButton.style.visibility = "hidden";
        } else {
            quitGameButton.style.visibility = "visible";
        }
    }

    function updatePlayerOut(id, playerView) {
        for (var i = 0; i < playerView.length; i++) {
            if (playerView["seat" + i].id === "seat" + id) {
                playerView["seat" + i].getElementsByClassName("seat")[0].style.background = "grey";
                playerView["seat" + i].getElementsByClassName("playerHand")[0].style.visibility = "hidden";
            }
        }
    }

    that.alertGameWon = alertGameWon;
    that.alertGameLost = alertGameLost;
    that.hidePlayerNames = hidePlayerNames;
    that.changeScreen = changeScreen;
    //that.disableWordInput = disableWordInput;
    //that.enableWordInput = enableWordInput;
    that.disableButton = disableButton;
    that.enableButton = enableButton;
    that.resetGameView = resetGameView;
    that.updatePlayerStack = updatePlayerStack;
    that.updatePlayerOut = updatePlayerOut;
    that.updateCurrentPlayer = updateCurrentPlayer;
    that.updateActionAlert = updateActionAlert;
    that.initPlayers = initPlayers;
    that.updatePot = updatePot;
    that.clearTimer = clearTimer;
    that.displayHands = displayHands;
    that.startTurnTimer = startTurnTimer;
    that.onHand = onHand;
    that.onRiver = onRiver;
    that.onFlop = onFlop;
    that.onTurn = onTurn;
    return that;
};