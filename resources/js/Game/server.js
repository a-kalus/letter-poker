/* eslint-env node */
var app = require('express')();
var exp = require('express');
var http = require('http').Server(app);
var io = require('socket.io')(http);
var port = process.env.PORT || 3000;
var path = require('path');
var Player = require('./Player.js');
var GameModel = require('./GameModel.js');
var DataProvider = require('./../Data/DataProvider.js');
var model;
var gamesStarted = 0;

let playerIndex = -1;

app.get('/', function (req, res) {
    res.sendFile(path.resolve('../../../index.html'));
});

app.use(exp.static(path.resolve('../../../')));

io.on('connection', function (socket) {
  

    //startNewGame(5, 1000, 'de');
    playerIndex++;
    socket.emit('id', playerIndex);
    //socket.on('id', (playerIndex) => io.emit('msg',playerIndex));
    socket.on('handRequest', function (pos) {
       var hand = [model.players[pos].getHand(),
        model.getScoreForChar(model.players[pos].getHand()[0]), model.getScoreForChar(model.players[pos].getHand()[1])];
        socket.emit('receiveHand', hand);
    });
    
    socket.on('check', function () {
        model.onCheck();
        io.emit('updatePot', model.getPot());
    });
    
    socket.on('raise',function (raiseAmount) {
        model.onRaise(raiseAmount);
        io.emit('updatePot', model.getPot());
    });
    
    socket.on('fold', function () {
        model.onFold();
        io.emit('updatePot', model.getPot());
    });
    
    socket.on('wordInput', function (input) {
        model.onWordInput(input);
    });

    if ((playerIndex > 1) && gamesStarted<=0) {
        startNewGame(playerIndex+1, 1000, 'de');
    }

});

http.listen(port, function () {
    console.log('listening on *:' + port);
});

function preFlop() {
    io.emit('preFlop', model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));
    

}

function flop() {
    var flopScore = [model.getScoreForChar(model.getCommunity()[0]), model.getScoreForChar(model.getCommunity()[1]), model.getScoreForChar(model.getCommunity()[2])];

    io.emit('flop', model.getCommunity(), flopScore)

}

function turn() {
    io.emit('turn', model.getCommunity(), model.getScoreForChar(model.getCommunity()[3]))
}

function river() {

    io.emit('river', model.getCommunity(), model.getScoreForChar(model.getCommunity()[4]))
}

function showdown() {

}

function onChangedPlayer(currentPlayer) {
    var hand = [model.getCurrentPlayer().getHand(),
        model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1])];
    io.emit('changedPl', currentPlayer, hand);

}

function onPlayerLeft(playerOutId) {
    io.emit('playerLeft', playerOutId);

}

function onChipstackUpdated(currentPlayer, updatedStack) {
    io.emit('chipsUpdate', currentPlayer, updatedStack);

}

function setupNewGameRound(hand) {
    console.log("new Round: "+model.getCurrentPlayer().getHand()[0]+model.getCurrentPlayer().getHand()[1]+model.getScoreForChar(model.getCurrentPlayer().getHand()[0])+ model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));
    
    io.emit('updatePot', model.getPot());
    
    var hand = [model.getCurrentPlayer().getHand(),
        model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1])];
    io.emit('newGameRound', hand);
    
}

function sendMessage(message) {
    io.emit('msg', message);
}

function startNewGame(numberOfPlayers, chipsPerPlayer, language) {
    //view.initPlayers(document.getElementsByClassName("seat"), numberOfPlayers, chipsPerPlayer);
    model = new GameModel(DataProvider, language, chipsPerPlayer);


    model.setOnPreFlopListener(preFlop);
    model.setOnFlopListener(flop);
    model.setOnTurnListener(turn);
    model.setOnRiverListener(river);
    model.setOnShowdownListener(showdown);
    model.setCurrentPlayerListener(onChangedPlayer);
    model.setOnPlayerLeftListener(onPlayerLeft);
    model.setPlayersChipstackUpdatedListener(onChipstackUpdated);
    model.setOnNewGameRoundListener(setupNewGameRound);

    //onGameStarted();
    model.startGame(numberOfPlayers, chipsPerPlayer);
    model.setMessageListener(sendMessage);
    io.emit('start', numberOfPlayers, chipsPerPlayer)
    console.log("started game of " + numberOfPlayers);
    gamesStarted++;

}