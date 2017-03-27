/* eslint-env browser */

var LetterPoker = LetterPoker || {};
LetterPoker = (function () {
    "use strict";
    var sock = io();
    sock.on('id', onIdReceived);
    sock.on('updatePot', onPotUpdate);
    sock.on('plJoined',onPlJoined);
    sock.on('start', startNewGame);
    sock.on('preFlop', preFlop);
    sock.on('flop', flop);
    sock.on('turn', turn);
    sock.on('river', river);
    sock.on('changedPl', onChangedPlayer);
    sock.on('playerLeft', onPlayerLeft);
    sock.on('chipsUpdate', onChipstackUpdated);
    sock.on('newGameRound', setupNewGameRound);
    sock.on('msg', sendMessage);
    sock.on('receiveHand', receiveHand);
    sock.on('showdown', showdown);
    sock.on('receiveHosts', showLobby);
    sock.on('showTiles', showHands)


    var that = {},
        handData = [],
        room,
        pos,
        gameController,
        view,
        gameMenu;



    function onPotUpdate(pot) {
        view.updatePot(document.getElementsByClassName("pot")[0], pot);
        console.log("pot up to date")
    }

    function onIdReceived(id, roomId) {
        pos = id;
        room = roomId;
        console.log("connected, your position: " + pos)
    }
    
    function onPlJoined(sumPlayers){
        gameMenu.onPlJoined(sumPlayers);
    }

    function receiveHand(hand) {
        view.onHand(hand[0], hand[1], hand[2])
        console.log(pos + " got hand: " + hand[0])
    }
    
    function showHands(hands){
        view.displayHands(hands, document.getElementsByClassName("seatouter"))
        
    }

    function preFlop(hand) {
        //view.onHand(hand);

    }

    function flop(community, flopScore) {
        view.onFlop(community, flopScore);
    }

    function turn(community, score) {
        view.onTurn(community, score);
    }

    function river(community, score) {

        view.onRiver(community, score);
    }

    function showdown() {
        view.enableWordInput(document.getElementById("logWordButton"));
    }

    function showLobby(hosts) {
        gameMenu.showGameLobby(hosts, document.getElementById("anzeigeTemplate"), document.getElementsByClassName("lobbyEntry")[0]);
    }

    function onCheckClicked() {
        sock.emit('check', room);
        /* if (position != model.players.indexOf(model.getCurrentPlayer())) {
         console.log("not your turn, turn of: " + model.players.indexOf(model.getCurrentPlayer()));
         return;
         }*/
        console.log("that was the player on turn: " + pos);

        /*local: */
        //view.updatePot(document.getElementsByClassName("pot")[0], model.getPot());

    }

    function onRaiseClicked() {
        var raiseAmount = document.getElementById("raiseInput").value;
        document.getElementById("raiseInput").value = "";
        if (raiseAmount > 0) {
            sock.emit('raise', raiseAmount, room);
        } else {
            //document.getElementById("noRaise").style.visibility = "visible";
        }
        //view.updatePot(document.getElementsByClassName("pot")[0], model.getPot());
    }

    function onFoldClicked() {
        sock.emit('fold', room);

    }

    function sendMessage(message) {
        var date = new Date();
        var h = date.getHours();
        if (h < 10) {
            h = "0" + h;
        }
        var m = date.getMinutes();
        if (m < 10) {
            m = "0" + m;
        }
        //var s = date.getSeconds();
        view.updateActionAlert(document.getElementById("protokollInput"), h + ":" + m + " " + " - " + message);
    }

    function onChangedPlayer(currentPlayer) {
        view.updateCurrentPlayer(currentPlayer, document.getElementsByClassName("seatouter"), pos, document.getElementById("raiseButton"), document.getElementById("checkButton"), document.getElementById("foldButton"));
        //view.onHand(hand[0], hand[1], hand[2]);

    }

    // function onHideShowHand() {
    //     view.hideShowHand();
    // }

    function setupNewGameRound(hand, dealerIndex) {
        sock.emit('handRequest', pos, room);
        view.onHand(hand[0], hand[1], hand[2]);
        view.resetGameView(document.getElementsByClassName("seatouter"), dealerIndex);
        //view.updateActionAlert(document.getElementsByClassName("alert alert-success")[0], "NEW ROUND");
        //view.updatePot(document.getElementsByClassName("pot")[0], 0);

    }

    function onLeaveGameClicked() {}

    function onWordLogged(input) {
        sock.emit('wordInput', input, pos, room);
        document.getElementById("wordInput").value = "";
        view.disableWordInput(document.getElementById("logWordButton"));
    }

    function onPlayerLeft(playerOutId) {
        view.updatePlayerOut(playerOutId, document.getElementsByClassName("seatouter"));
    }

    function onChipstackUpdated(currentPlayer, updatedStack) {
        view.updatePlayerStack(document.getElementsByClassName("seatouter"), updatedStack, currentPlayer);
    }

    function createNewGame() {
        var language;
        var hostname = document.getElementById("hostName").value;
        document.getElementById("hostName").value = "";
        if (document.getElementsByClassName("btn btn-primary active")[0].getElementsByClassName("language")[0].id === "en") {
            language = "en";
        } else {
            language = "de";
        }
        sock.emit('hosted', language, hostname);
        gameMenu.newGameView(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0],
            document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], hostname, language);
    }

    function onStartGameClicked() {
        sock.emit('startClicked', room);
        view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        gameMenu.hideWaitRoom(document.getElementsByClassName("waitRoom")[0]);
        gameMenu.enableMenuButton(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0]);
    }

    function startNewGame(players, chips, dealerIndex, currentIndex) {
        console.log("roomid =" + room);
        view.initPlayers(document.getElementsByClassName("seatouter"), players, chips, dealerIndex);
        onChangedPlayer(currentIndex);
        sock.emit('handRequest', pos, room);
    }

    function quitGameClicked() {
        view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        view.hidePlayerNames(document.getElementsByClassName("seatouter"));
    }

    function onJoinGameClicked() {
        // sock.emit('joined',0);
        // view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        sock.emit('requestHosts');
    }

    function onGameSelected(room) {
        var name = document.getElementById("joinGameName").value;
        view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        sock.emit('joined', room, name);
    }

    function init() {

        gameController = new LetterPoker.GameController(document.getElementById("leaveGame"), document.getElementById("raiseButton"), document.getElementById("checkButton"),
            document.getElementById("foldButton"), document.getElementById("logWordButton"), document.getElementById("wordInput"), /*document.getElementById("hideShowHand"),*/
            document.getElementById("quitGame"));

        gameController.init();
        //gameController.setGameStartedListener(onGameStarted);


        view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));


        gameMenu = new LetterPoker.GameMenu(document.getElementById("createNewGameButton"), document.getElementById("openGameLobby"), document.getElementById("startGame"));
        gameMenu.init();
        gameMenu.setOnStartGameListener(onStartGameClicked);
        gameMenu.setCreateNewGameListener(createNewGame);
        gameMenu.setOnJoinGameListener(onJoinGameClicked);
        gameMenu.setOnGameClickedListener(onGameSelected);


        gameController.onQuitGameListener(quitGameClicked);
        gameController.setOnCheckListener(onCheckClicked);
        gameController.setOnRaiseListener(onRaiseClicked);
        gameController.setOnFoldListener(onFoldClicked);
        gameController.setOnWordListener(onWordLogged);
        // gameController.setOnLeaveGameListener(onLeaveGameClicked);
        // gameController.setHideShowListener(onHideShowHand);
        //if local: startNewGame(5, 1000, 'de');

    }
    //that.startNewGame = startNewGame
    //that.onPlayerLeft = onPlayerLeft;
    //that.onChangedPlayer = onChangedPlayer;
    //that.sendMessage = sendMessage;
    that.init = init;
    return that;
}());
module.exports = LetterPoker;