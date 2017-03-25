/**
 * Created by joshuabenker on 25.03.17.
 */

LetterPoker.GameMenu = function (createGameButton, openGameLobby, startGameButton) {
  "use strict";
  var that = {},
    createNewGame,
    onJoinGameClicked,
    onStartGameClicked;

  function init(){
    createGameButton.addEventListener('click', onCreateNewGame);
    startGameButton.addEventListener('click', onStartGame);
    openGameLobby.addEventListener('click', onJoinGame);
  }
  
  function onJoinGame(){
    onJoinGameClicked();
  }

  function onCreateNewGame(){
    createNewGame();
  }

  function onStartGame(){
    onStartGameClicked();
  }

  function showGameLobby(hosts){
    console.log(hosts);
  }

  function newGameView(newGameRoundButton, openGameLobbyButton, waitRoomView, waitRoomHost, waitRoomLanguage, waitRoomChips, hostname, language, chips){
    newGameRoundButton.className += " no-click disabled";
    openGameLobbyButton.className += " no-click disabled";
    waitRoomView.style.visibility="visible";
    waitRoomHost.innerHTML += "<div> <strong>Host: </strong>"+hostname + "</div>";
    waitRoomLanguage.innerHTML += "<div> <strong>Language: </strong>" + language + "</div>";
    waitRoomChips.innerHTML += "<div> <strong>Chips per Player: </strong>"+chips + "</div>";
  }

  function enableMenuButton(newGameRoundButton, openGameLobbyButton, waitRoomHost, waitRoomLanguage, waitRoomChips){
    newGameRoundButton.className = "btn btn-success btn-lg btn-block";
    openGameLobbyButton.className = "btn btn-success btn-lg btn-block";
    waitRoomHost.innerHTML = "";
    waitRoomChips.innerHTML="";
    waitRoomLanguage.innerHTML="";

  }

  function setOnJoinGameListener(listener){
    onJoinGameClicked=listener;
  }

  function setOnStartGameListener(listener){
    onStartGameClicked=listener;
  }

  function setCreateNewGameListener(listener){
    createNewGame = listener;
  }

  function hideWaitRoom(waitRoomView){
    waitRoomView.style.visibility ="hidden";
  }


  that.showGameLobby=showGameLobby;
  that.onJoinGame=onJoinGame;
  that.setOnJoinGameListener=setOnJoinGameListener;
  that.enableMenuButton=enableMenuButton;
  that.hideWaitRoom=hideWaitRoom;
  that.newGameView=newGameView;
  that.onStartGame=onStartGame;
  that.setOnStartGameListener=setOnStartGameListener;
  that.init=init;
  that.onCreateNewGame = onCreateNewGame;
  that.setCreateNewGameListener=setCreateNewGameListener;
  return that;
  
};
