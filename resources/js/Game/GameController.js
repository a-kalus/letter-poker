/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (leaveGameEl, raiseEl, checkEl, foldEl, logWordEl, wordInputEl, decreaseInpEl, raiseInputEl, increaseInpEl, quitGameButton) {
    "use strict";

    var that = {},

        onRaiseClicked,
        onCheckClicked,
        onFoldClicked,
        onWordLogged,
        onLeaveGameClicked,
        quitGameClicked;



    function init() {
        // hideShowButton.addEventListener("click", hideShowHand);
        raiseEl.addEventListener("click", onRaise);
        checkEl.addEventListener("click", onCheck);
        foldEl.addEventListener("click", onFold);
        logWordEl.addEventListener("click", onWord);
        quitGameButton.addEventListener("click", onQuitGame);
        decreaseInpEl.addEventListener("click", onInputDown);
        increaseInpEl.addEventListener("click", onInputUp);
    }

    function onQuitGame() {
        quitGameClicked();
    }

    function onInputUp() {
        var val =  parseInt(raiseInputEl.value);
        if (Number.isInteger(val)) {
            raiseInputEl.value = val + 10;
        }
    }

    function onInputDown() {
        var val =  parseInt(raiseInputEl.value);
        if (Number.isInteger(val)) {
            if ((val - 10) >= 5) {
                raiseInputEl.value = val - 10;
            }
        }
    }



    function onRaise() {
        onRaiseClicked();
    }

    function onCheck() {
        onCheckClicked();
    }

    // function hideShowHand(){
    //     onHideShowHand();
    // }

    function onFold() {
        onFoldClicked();
    }

    function onWord() {
        onWordLogged(wordInputEl.value);

    }


    function onLeaveGame() {
        onLeaveGameClicked();
    }

    function onQuitGameListener(listener) {
        quitGameClicked = listener;
    }

    // function setHideShowListener(listener){
    //     onHideShowHand = listener;
    // }

    function setOnRaiseListener(listener) {
        onRaiseClicked = listener;
    }

    function setOnCheckListener(listener) {
        onCheckClicked = listener;
    }

    function setOnFoldListener(listener) {
        onFoldClicked = listener;
    }

    function setOnWordListener(listener) {
        onWordLogged = listener;
    }

    function setGameStartedListener(listener) {
        //onGameStarted = listener;

    }

    that.onQuitGame = onQuitGame;
    that.onQuitGameListener = onQuitGameListener;
    // that.hideShowHand=hideShowHand;
    that.setGameStartedListener = setGameStartedListener;
    // that.setHideShowListener=setHideShowListener;
    that.onRaise = onRaise;
    that.onCheck = onCheck;
    that.onFold = onFold;
    that.onWord = onWord;
    that.onLeaveGame = onLeaveGame;
    that.setOnRaiseListener = setOnRaiseListener;
    that.setOnCheckListener = setOnCheckListener;
    that.setOnFoldListener = setOnFoldListener;
    that.setOnWordListener = setOnWordListener;
    that.init = init;
    return that;
};