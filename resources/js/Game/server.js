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
var games = [];
var gamesStarted = 0;

let playerIndex = -1;

app.get('/', function (req, res) {
    res.sendFile(path.resolve('../../../index.html'));
});

app.use(exp.static(path.resolve('../../../')));

io.on('connection', function (socket) {
/*
    playerIndex++;
    socket.emit('id', playerIndex);
    socket.join("room" + gamesStarted)
*/
  
    socket.on('hosted', function () {
        socket.emit('id', 0);
        socket.join("room" + gamesStarted)
    });
    
    socket.on('joined', function (roomId, plsJoined) {
        socket.emit('id', io.sockets.clients('room'+ roomId).length+1);
        socket.join("room" + roomId);
        //io.to("room" + roomId).emit('newPlayer', games[room].getPot());
    });
    
    socket.on('started', function (roomId, plsJoined) {
        startNewGame(playerIndex + 1, 1000, 'de', gamesStarted);
    });

    socket.on('handRequest', function (pos, room) {
        console.log(">room: " + room + " gameslength: " + games.length)
        var hand = [games[room].players[pos].getHand(),
      games[room].getScoreForChar(games[room].players[pos].getHand()[0]), games[room].getScoreForChar(games[room].players[pos].getHand()[1])];
        socket.emit('receiveHand', hand);
    });

    socket.on('check', function (room) {
        games[room].onCheck();
        io.to(room).emit('updatePot', games[room].getPot());
    });

    socket.on('raise', function (raiseAmount, room) {
        games[room].onRaise(raiseAmount);
        io.to(room).emit('updatePot', games[room].getPot());
    });

    socket.on('fold', function (room) {
        games[room].onFold();
        io.to(room).emit('updatePot', games[room].getPot());
    });

    socket.on('wordInput', function (input, pos, room) {
        games[room].onWordInput(input, pos);
    });

   /* if (playerIndex > 2) {
        startNewGame(playerIndex + 1, 1000, 'de', gamesStarted);
        playerIndex = -1;
    }
*/


});

http.listen(port, function () {
    console.log('listening on *:' + port);
});

function preFlop(model) {
    io.to('room' + model.getModelId()).emit('preFlop', model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));


}

function flop(model) {
    var flopScore = [model.getScoreForChar(model.getCommunity()[0]), model.getScoreForChar(model.getCommunity()[1]), model.getScoreForChar(model.getCommunity()[2])];

    io.to('room' + model.getModelId()).emit('flop', model.getCommunity(), flopScore)

}

function turn(model) {
    io.to('room' + model.getModelId()).emit('turn', model.getCommunity(), model.getScoreForChar(model.getCommunity()[3]))
}

function river(model) {

    io.to('room' + model.getModelId()).emit('river', model.getCommunity(), model.getScoreForChar(model.getCommunity()[4]))
}

function showdown(model) {
    console.log("showdown...");
    io.to('room' + model.getModelId()).emit('showdown');

}

function onChangedPlayer(model, currentPlayer) {
    var hand = [model.getCurrentPlayer().getHand(),
    model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1])];
    io.to('room' + model.getModelId()).emit('changedPl', currentPlayer, hand);

}

function onPlayerLeft(modelID, playerOutId) {
    io.to('room' + modelID).emit('playerLeft', playerOutId);

}

function onChipstackUpdated(modelID, currentPlayer, updatedStack) {
    io.to('room' + modelID).emit('chipsUpdate', currentPlayer, updatedStack);

}

function setupNewGameRound(model) {
    io.to('room' + model.getModelId()).emit('updatePot', model.getPot());

    var hand = [model.getCurrentPlayer().getHand(),
    model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1])];
    io.to('room' + model.getModelId()).emit('newGameRound', hand, model.getDealerIndex());

}

function sendMessage(roomId, message) {
    io.to('room' + roomId).emit('msg', message);
}

function disableRaise(roomId) {
    io.to('room' + roomId).emit('disRaise');
}

function startNewGame(numberOfPlayers, chipsPerPlayer, language, gameId) {
    //view.initPlayers(document.getElementsByClassName("seat"), numberOfPlayers, chipsPerPlayer);
    var model = new GameModel(DataProvider, language, chipsPerPlayer, gameId);



    model.setOnPreFlopListener(preFlop);
    model.setOnFlopListener(flop);
    model.setOnTurnListener(turn);
    model.setOnRiverListener(river);
    model.setOnShowdownListener(showdown);
    model.setCurrentPlayerListener(onChangedPlayer);
    model.setOnPlayerLeftListener(onPlayerLeft);
    model.setPlayersChipstackUpdatedListener(onChipstackUpdated);
    model.setOnNewGameRoundListener(setupNewGameRound);
    model.setOnAllinListener(disableRaise);
    //onGameStarted();

    model.setMessageListener(sendMessage);

    model.startGame(numberOfPlayers, chipsPerPlayer);

    games.push(model);

    io.to('room' + gameId).emit('start', numberOfPlayers, chipsPerPlayer, model.getModelId(), model.getDealerIndex());
    console.log("started game of " + numberOfPlayers);
    gamesStarted++;

}