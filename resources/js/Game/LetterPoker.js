/* eslint-env browser */

var LetterPoker = LetterPoker || {};
LetterPoker = (function () {
    "use strict";
    
    const MIN_PLAYERS = 2;
    const MAX_PLAYERS =10;
    var sock = io();
    sock.on("id", onIdReceived);
    sock.on("updatePot", onPotUpdate);
    sock.on("plJoined", onPlJoined);
    sock.on("start", startNewGame);
    sock.on("preFlop", preFlop);
    sock.on("flop", flop);
    sock.on("turn", turn);
    sock.on("river", river);
    sock.on("changedPl", onChangedPlayer);
    sock.on("playerLeft", onPlayerLeft);
    sock.on("chipsUpdate", onChipstackUpdated);
    sock.on("newGameRound", setupNewGameRound);
    sock.on("msg", sendMessage);
    sock.on("receiveHand", receiveHand);
    sock.on("showdown", showdown);
    sock.on("receiveHosts", showLobby);
    sock.on("showTiles", showHands);
    sock.on("gameOver", onGameOver);

    var that = {},
        room,
        pos,
        gameController,
        view,
        gameMenu;

    function onPotUpdate(pot) {
        view.updatePot(document.getElementsByClassName("pot")[0], pot);
    }

    function onIdReceived(id, roomId) {
        pos = id;
        room = roomId;
        console.log("connected, your position: " + pos);
    }

    function onPlJoined(sumPlayers) {
        gameMenu.onPlJoined(sumPlayers);
        if(sumPlayers==MIN_PLAYERS){console.log("allow start");gameMenu.allowStart();}
        if(sumPlayers==MAX_PLAYERS){}
    }

    function receiveHand(hand) {
        view.onHand(hand[0], hand[1], hand[2]);
        console.log(pos + " got hand: " + hand[0]);
    }

    function showHands(hands) {
        view.displayHands(hands, document.getElementsByClassName("seatouter"));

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

    function showdown(bettingPls) {
        for (var i = 0; i < bettingPls.length; i++) {
            if (bettingPls[i] == pos) {
                view.enableWordInput(document.getElementById("logWordButton"));
                view.clearTimer();
                view.startTurnTimer(onWordTimeUp,45,"Log word in:");

            }
        }
    }

    function showLobby(hosts) {
        gameMenu.showGameLobby(hosts, document.getElementById("lobbyTemplate"), document.getElementsByClassName("lobbyEntry")[0]);
    }

    function onCheckClicked() {
        sock.emit("check", room, pos);
        /* if (position != model.players.indexOf(model.getCurrentPlayer())) {
         console.log("not your turn, turn of: " + model.players.indexOf(model.getCurrentPlayer()));
         return;
         }*/
        view.clearTimer();
    }

    function onRaiseClicked(raiseAmount) {
        sock.emit("raise", raiseAmount, room, pos);
        view.clearTimer();
    }

    function onFoldClicked() {
        sock.emit("fold", room, pos);
        view.clearTimer();

    }

    function sendMessage(message) {
        var date = new Date(),
            h = date.getHours();
        if (h < 10) {
            h = "0" + h;
        }
        var m = date.getMinutes();
        if (m < 10) {
            m = "0" + m;
        }
        view.updateActionAlert(document.getElementById("logInput"), h + ":" + m + " " + " - " + message);
    }

    function onChangedPlayer(currentPlayer) {
        view.updateCurrentPlayer(currentPlayer, document.getElementsByClassName("seatouter"), pos, document.getElementById("raiseButton"), document.getElementById("checkButton"), document.getElementById("foldButton"));

        if (currentPlayer == pos) {
            view.startTurnTimer(onTimeUp,30,"Your turn:");
        } else {
            view.clearTimer()
        }
        //view.onHand(hand[0], hand[1], hand[2]);

    }

    function setupNewGameRound(hand, dealerIndex) {
        sock.emit("handRequest", pos, room);
        view.onHand(hand[0], hand[1], hand[2]);
        view.resetGameView(document.getElementsByClassName("seatouter"), dealerIndex);
        //view.updateActionAlert(document.getElementsByClassName("alert alert-success")[0], "NEW ROUND");
        //view.updatePot(document.getElementsByClassName("pot")[0], 0);

    }

    function onWordLogged(input) {
        sock.emit("wordInput", input, pos, room);
        document.getElementById("wordInput").value = "";
        view.disableWordInput(document.getElementById("logWordButton"));
        view.clearTimer();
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
        sock.emit("hosted", language, hostname);
         gameMenu.setOnStartGameListener(onStartGameClicked);
        
       /* gameMenu.newGameView(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0],
            document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], hostname, language);*/
         gameMenu.newWaitView(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0]);
    }

    function onStartGameClicked() {
        sock.emit("startClicked", room);
    }

    function startNewGame(players, chips, dealerIndex, currentIndex) {
        view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        gameMenu.hideWaitRoom(document.getElementsByClassName("waitRoom")[0]);
        gameMenu.enableMenuButton(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0]);
        
        
        
        console.log("roomid =" + room);
        view.initPlayers(document.getElementsByClassName("seatouter"), players, chips, dealerIndex);
        onChangedPlayer(currentIndex);
        sock.emit("handRequest", pos, room);
        window.addEventListener("unload", quitGameClicked);
    }

    function quitGameClicked() {
        view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
        view.hidePlayerNames(document.getElementsByClassName("seatouter")); //TODO raus?
        sock.emit("quit", pos, room);
        location.reload();
    }

    function onJoinGameClicked() {
        sock.emit("requestHosts");
    }

    function onGameSelected(room) {
        var name = document.getElementById("joinGameName").value;
        
        //view.changeScreen(document.getElementById("menu-screen"), document.getElementById("game-screen"), document.getElementById("quitGame"));
         gameMenu.newWaitView(document.getElementById("newGameRound"), document.getElementById("openNameFormular"), document.getElementsByClassName("waitRoom")[0], document.getElementsByClassName("waitRoom")[0].getElementsByClassName("waitRoomElement")[0]);
       
        sock.emit("joined", room, name);
        //alert("Please wait for the host to start the game. This can take a couple of minutes.");
    }

    function onTimeUp() {
        onFoldClicked();
    }

    function onWordTimeUp() {
        onWordLogged("");
    }
    
    function onGameOver(won, id){
        if(pos===id){if(won){view.alertGameWon();}else{view.alertGameLost();}}
    }

    function init() {

        gameController = new LetterPoker.GameController(document.getElementById("raiseButton"), document.getElementById("checkButton"),
            document.getElementById("foldButton"), document.getElementById("logWordButton"), document.getElementById("wordInput"), document.getElementById("decrease"), document.getElementById("raiseInput"), document.getElementById("increase"),
            document.getElementById("quitGame"));

        gameController.init();
        //gameController.setGameStartedListener(onGameStarted);

        view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"), document.getElementById("timer"));

        gameMenu = new LetterPoker.GameMenu(document.getElementById("createNewGameButton"), document.getElementById("openGameLobby"), document.getElementById("startGame"));
        gameMenu.init();
       
        gameMenu.setCreateNewGameListener(createNewGame);
        gameMenu.setOnJoinGameListener(onJoinGameClicked);
        gameMenu.setOnGameClickedListener(onGameSelected);

        gameController.onQuitGameListener(quitGameClicked);
        gameController.setOnCheckListener(onCheckClicked);
        gameController.setOnRaiseListener(onRaiseClicked);
        gameController.setOnFoldListener(onFoldClicked);
        gameController.setOnWordListener(onWordLogged);
    }
    //that.startNewGame = startNewGame
    //that.onPlayerLeft = onPlayerLeft;
    //that.onChangedPlayer = onChangedPlayer;
    //that.sendMessage = sendMessage;
    that.init = init;
    return that;
}());
module.exports = LetterPoker;