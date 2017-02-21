/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function () {
  "use strict";
  var that = {},
    onRaiseClicked,
    onCheckClicked,
    onFoldClicked,
    onLeaveGameClicked;
    
  

  function init() {
    document.getElementsByClassName("btn btn-primary")[1].addEventListener("click", onRaise);
    document.getElementsByClassName("btn btn-primary")[2].addEventListener("click", onCheck);
    document.getElementsByClassName("btn btn-primary")[3].addEventListener("click", onFold);
    document.getElementsByClassName("btn btn-primary")[0].addEventListener("click", onLeaveGame);
  }

  function onStartButtonClicked() {
    //onGameStarted();
  }

  function onRaise(){
    onRaiseClicked();
  }

  function onCheck(){
    onCheckClicked();
  }

  function onFold(){
    onFoldClicked();
  }

  function onLeaveGame(){
    onLeaveGameClicked();
  }

  function setOnRaiseListener(listener){
    onRaiseClicked = listener;
  }

  function setOnCheckListener(listener){
    onCheckClicked = listener;
  }

  function setOnFoldListener(listener){
    onFoldClicked = listener;
  }

  function setOnLeaveGameListener(listener){
    onLeaveGameClicked = listener;
  }

  function setGameStartedListener(listener) {
    //onGameStarted = listener;
    
  }

  that.setGameStartedListener = setGameStartedListener;

  that.onRaise = onRaise;
  that.onCheck = onCheck;
  that.onFold = onFold;
  that.onLeaveGame = onLeaveGame;
  that.setOnRaiseListener = setOnRaiseListener;
  that.setOnCheckListener = setOnCheckListener;
  that.setOnLeaveGameListener = setOnLeaveGameListener;
  that.setOnFoldListener = setOnFoldListener;
  that.init = init;
  return that;
};