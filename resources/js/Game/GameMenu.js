/**
 * Created by joshuabenker on 25.03.17.
 */

LetterPoker.GameMenu = function (createGameButton, openGameLobby, startGameButton) {
  "use strict";
  var that = {},
    createNewGame,
    onJoinGameClicked,
    onStartGameClicked,
    onGameSelected;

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

  function showGameLobby(hosts, template, lobbyEntryView){
    while(lobbyEntryView.hasChildNodes()){
      lobbyEntryView.removeChild(lobbyEntryView.firstChild);
    }
    for(var i =0; i<hosts.length; i++){
      var room = hosts[i][0];
      var players = hosts[i][1];
      var language = hosts[i][2];
      var hostname = hosts[i][3];
      var entry = createLobbyEntry(room, players, language, hostname, template);
      lobbyEntryView.appendChild(entry);
    }
    initButtonListeners(lobbyEntryView);
  }

  function initButtonListeners(lobbyEntryView){
    for(var i =0; i< lobbyEntryView.getElementsByClassName("lobbyButton").length; i++){
      var entryButtonId=lobbyEntryView.getElementsByClassName("lobbyButton")[i].id;
      // console.log(lobbyEntryView.getElementsByClassName("lobbyButton")[i]);
      lobbyEntryView.getElementsByClassName("lobbyButton")[i].addEventListener('click', function(){
        onGameClicked(entryButtonId);
      }, false);
    }
  }

  function onGameClicked(entryButtonId){
    onGameSelected(entryButtonId);
  }

  function createLobbyEntry(room, players, language, hostname, lobbyTemplate){
    var entry = lobbyTemplate.innerHTML;
    entry = entry.replace("{{room}}", room);
    entry = entry.replace("{{players}}", players);
    entry = entry.replace("{{language}}", language);
    entry = entry.replace("{{hostname}}", hostname);
    entry = entry.replace("{{id}}", room);
    var lobbyEntry = document.createElement('p');
    lobbyEntry.innerHTML=entry;
    return lobbyEntry;

  }
  
  

  function newGameView(newGameRoundButton, openGameLobbyButton, waitRoomView, waitRoomHost, waitRoomLanguage, hostname, language){
    newGameRoundButton.className += " no-click disabled";
    openGameLobbyButton.className += " no-click disabled";
    waitRoomView.style.visibility="visible";
    waitRoomHost.innerHTML += "<div> <strong>Host: </strong>"+hostname + "</div>";
    waitRoomLanguage.innerHTML += "<div> <strong>Language: </strong>" + language + "</div>";

  }

  function enableMenuButton(newGameRoundButton, openGameLobbyButton, waitRoomHost, waitRoomLanguage){
    newGameRoundButton.className = "btn btn-success btn-lg btn-block";
    openGameLobbyButton.className = "btn btn-success btn-lg btn-block";
    waitRoomHost.innerHTML = "";
    waitRoomLanguage.innerHTML="";

  }

  function setOnGameClickedListener(listener){
    onGameSelected=listener;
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

  that.onGameClicked=onGameClicked;
  that.setOnGameClickedListener=setOnGameClickedListener;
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
