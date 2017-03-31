/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (raiseEl, checkEl, foldEl, logWordEl, wordInputEl, decreaseInpEl, raiseInputEl, increaseInpEl, quitGameButton) {
  "use strict";
  const RAISE_SCROLL_VAL=10;
  var that = {},

    onRaiseClicked,
    onCheckClicked,
    onFoldClicked,
    onWordLogged,
    quitGameClicked;

  function init() {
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
    var val = parseInt(raiseInputEl.value);
    if (Number.isInteger(val)) {
      raiseInputEl.value = val + RAISE_SCROLL_VAL;
    }
  }

  function onInputDown() {
    var val = parseInt(raiseInputEl.value);
    if (Number.isInteger(val)) {
      if ((val - RAISE_SCROLL_VAL) >= 1) {
        raiseInputEl.value = val - RAISE_SCROLL_VAL;
      }
    }
  }

  function onRaise() {
    var raiseAmount = raiseInputEl.value;
    raiseInputEl.value = 10;
    if (raiseAmount > 0) {
      onRaiseClicked(raiseAmount);
            //disableTurnButtons();
    }

  }

  function onCheck() {
    onCheckClicked();
        //disableTurnButtons();
  }

  function onFold() {
    onFoldClicked();
        //disableTurnButtons();
  }

  function onWord() {
    onWordLogged(wordInputEl.value);

  }

  function onQuitGameListener(listener) {
    quitGameClicked = listener;
  }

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

  that.onQuitGame = onQuitGame;
  that.onQuitGameListener = onQuitGameListener;
  that.onRaise = onRaise;
  that.onCheck = onCheck;
  that.onFold = onFold;
  that.onWord = onWord;
  that.setOnRaiseListener = setOnRaiseListener;
  that.setOnCheckListener = setOnCheckListener;
  that.setOnFoldListener = setOnFoldListener;
  that.setOnWordListener = setOnWordListener;
  that.init = init;
  return that;
};