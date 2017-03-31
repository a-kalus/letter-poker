/* global LetterPoker */

LetterPoker.GameMenu = function (createGameButton, openGameLobby, startGameButton) {
  "use strict";
  var that = {},
    joinedHintEl,
    createNewGame,
    onJoinGameClicked,
    onStartGameClicked,
    onGameSelected;

  function init() {
    createGameButton.addEventListener("click", onCreateNewGame);
    startGameButton.addEventListener("click", onStartGame);
    openGameLobby.addEventListener("click", onJoinGame);
  }

  function onJoinGame() {
    onJoinGameClicked();
  }

  function onCreateNewGame() {
    createNewGame();
  }

  function onStartGame() {
    onStartGameClicked();
  }

  function onPlJoined(sumPlayers) {
    if (joinedHintEl === undefined) {
      return;
    }
    joinedHintEl.innerHTML = "<div> <strong>Co-Players: </strong>You and " + parseInt(sumPlayers - 1) + " other players are in this room.</div><br> Waiting for further players...";
  }

  function showGameLobby(hosts, template, lobbyEntryView) {
    var i,room,players,language,hostname,entry;
    while (lobbyEntryView.hasChildNodes()) {
      lobbyEntryView.removeChild(lobbyEntryView.firstChild);
    }
    for (i = 0; i < hosts.length; i++) {
      room = hosts[i][0];
      players = hosts[i][1];
      language = hosts[i][2];
      hostname = hosts[i][3];
      entry = createLobbyEntry(room, players, language, hostname, template);
      lobbyEntryView.appendChild(entry);
    }
    initButtonListeners(lobbyEntryView);
  }

  function initButtonListeners(lobbyEntryView) {
    var i;
    for (i = 0; i < lobbyEntryView.getElementsByClassName("lobbyButton").length; i++) {
      lobbyEntryView.getElementsByClassName("lobbyButton")[i].addEventListener("click", function () {
        var entryButtonId = this.id;
        onGameClicked(entryButtonId);
      }, false);
    }
  }

  function onGameClicked(entryButton) {
    onGameSelected(entryButton);
  }

  function createLobbyEntry(room, players, language, hostname, lobbyTemplate) {
    var entry = lobbyTemplate.innerHTML,lobbyEntry;
    entry = entry.replace("{{room}}", room);
    entry = entry.replace("{{players}}", players);
    entry = entry.replace("{{language}}", language);
    entry = entry.replace("{{hostname}}", hostname);
    entry = entry.replace("{{id}}", room);
    lobbyEntry = document.createElement("p");
    lobbyEntry.innerHTML = entry;
    return lobbyEntry;

  }

  function newWaitView(newGameRoundButton, openGameLobbyButton, waitRoomView, waitRoomPlayers) {
    newGameRoundButton.className += " no-click disabled";
    openGameLobbyButton.className += " no-click disabled";
    waitRoomView.style.visibility = "visible";
    joinedHintEl = waitRoomPlayers;
    joinedHintEl.innerHTML += "<div> <strong>Co-Players: </strong>No one has joined you yet. Waiting for some players...</div>";
  }

  function enableMenuButton(newGameRoundButton, openGameLobbyButton, waitRoomHost, waitRoomLanguage) {
    newGameRoundButton.className = "btn btn-success btn-lg btn-block";
    openGameLobbyButton.className = "btn btn-success btn-lg btn-block";
    waitRoomHost.innerHTML = "";
    waitRoomLanguage.innerHTML = "";

  }

  function allowStart() {
    startGameButton.classList.remove("disabled");
    startGameButton.classList.remove("no-click");
  }

  function setOnGameClickedListener(listener) {
    onGameSelected = listener;
  }

  function setOnJoinGameListener(listener) {
    onJoinGameClicked = listener;
  }

  function setOnStartGameListener(listener) {
    startGameButton.style.visibility = "visible";
    onStartGameClicked = listener;
  }

  function setCreateNewGameListener(listener) {
    createNewGame = listener;
  }

  function hideWaitRoom(waitRoomView) {
    waitRoomView.style.visibility = "hidden";
    startGameButton.style.visibility = "hidden";
  }

  that.allowStart = allowStart;
  that.onGameClicked = onGameClicked;
  that.onPlJoined = onPlJoined;
  that.setOnGameClickedListener = setOnGameClickedListener;
  that.showGameLobby = showGameLobby;
  that.onJoinGame = onJoinGame;
  that.setOnJoinGameListener = setOnJoinGameListener;
  that.enableMenuButton = enableMenuButton;
  that.hideWaitRoom = hideWaitRoom;
  that.newWaitView = newWaitView;
  that.onStartGame = onStartGame;
  that.setOnStartGameListener = setOnStartGameListener;
  that.init = init;
  that.onCreateNewGame = onCreateNewGame;
  that.setCreateNewGameListener = setCreateNewGameListener;
  return that;

};