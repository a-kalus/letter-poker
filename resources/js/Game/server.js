/* eslint-env node */
var app = require("express")();
var exp = require("express");
var http = require("http").Server(app);
var io = require("socket.io")(http);
var port = process.env.PORT || 3000;
var path = require("path");
var Player = require("./Player.js");
var GameModel = require("./GameModel.js");
var DataProvider = require("./../Data/DataProvider.js");
var hosts = [];
var games = [];
var gamesStarted = 0;
const MAX_PLAYERS =10,
      CHIPS_PER_PL=1000;

app.get("/", function (req, res) {
    res.sendFile(path.resolve("../../../index.html"));
});

app.use(exp.static(path.resolve("../../../")));

io.on("connection", function (socket) {

    socket.on("hosted", function (lang, name) {
        if(name==""){name="anon host"}
        var hostId = games.length;
        var roomName = "room" + hostId;
        initModel(CHIPS_PER_PL, lang);
        socket.emit("id", 0, hostId, name);
        socket.join(roomName);

        var plNames = [];
        plNames.push(name);

        hosts.push([roomName, 1, lang, name, plNames, ]);
    });

    socket.on("joined", function (roomName, name) {
        
        
        var room = io.sockets.adapter.rooms[roomName],
            roomId = roomName.replace("room", "");

        socket.emit("id", room.length, roomId);
        if(name==""){name="Player "+ parseInt(room.length+1)}
        for (var i = 0; i < hosts.length; i++) {
            if (hosts[i][0] == roomName) {
                hosts[i][1] = room.length + 1;
                hosts[i][4][room.length] = name;
                break;
            }
        }

        socket.join(roomName);
        if(room.length===MAX_PLAYERS){startGameForRoomId(roomId);}else{
        io.to(roomName).emit("plJoined", room.length);}
    });

    socket.on("requestHosts", function () {
        socket.emit("receiveHosts", hosts);
    });

    socket.on("startClicked", function (roomId){startGameForRoomId(roomId)});

    socket.on("handRequest", function (pos, room) {
        var hand = [games[room].players[pos].getHand(),
      games[room].getScoreForChar(games[room].players[pos].getHand()[0]), games[room].getScoreForChar(games[room].players[pos].getHand()[1]), ];
        socket.emit("receiveHand", hand);
    });

    socket.on("check", function (room, pos) {
        games[room].onCheck(pos);
        io.to("room" + room).emit("updatePot", games[room].getPot());
    });

    socket.on("raise", function (raiseAmount, room, pos) {
        games[room].onRaise(raiseAmount, pos);
        io.to("room" + room).emit("updatePot", games[room].getPot());
    });

    socket.on("fold", function (room, pos) {
        games[room].onFold(pos);
        io.to("room" + room).emit("updatePot", games[room].getPot());
    });

    socket.on("wordInput", function (input, pos, room) {
        games[room].onWordInput(input, pos);
    });

    socket.on("quit", function (pos, room) {
        //TODO: games[room] muss existieren
        if(games[room]===undefined){return;}
        if ((pos >= 0) && (room >= 0)) {
            games[room].onGameLeft(pos);
        }
    });

});

http.listen(port, function () {
    console.log("listening on *:" + port);
});

function preFlop(model) {
    io.to("room" + model.getModelId()).emit("preFlop", model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));

}

function flop(model) {
    var flopScore = [model.getScoreForChar(model.getCommunity()[0]), model.getScoreForChar(model.getCommunity()[1]), model.getScoreForChar(model.getCommunity()[2]), ];

    io.to("room" + model.getModelId()).emit("flop", model.getCommunity(), flopScore);

}

function turn(model) {
    io.to("room" + model.getModelId()).emit("turn", model.getCommunity(), model.getScoreForChar(model.getCommunity()[3]));
}

function river(model) {

    io.to("room" + model.getModelId()).emit("river", model.getCommunity(), model.getScoreForChar(model.getCommunity()[4]));
}

function showdown(modelId, bettingPls) {
    console.log("showdown...");
    io.to("room" + modelId).emit("showdown", bettingPls);
}

function showTiles(modelId, hands) {
    io.to("room" + modelId).emit("showTiles", hands);
}

function onChangedPlayer(model, currentPlayer) {
    /*var hand = [model.getCurrentPlayer().getHand(),
    model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1])];*/
    io.to("room" + model.getModelId()).emit("changedPl", currentPlayer);

}

function onPlayerLeft(modelID, playerOutId) {
    io.to("room" + modelID).emit("playerLeft", playerOutId);

}

function onChipstackUpdated(modelID, currentPlayer, updatedStack) {
    io.to("room" + modelID).emit("chipsUpdate", currentPlayer, updatedStack);

}

function setupNewGameRound(model) {
    setTimeout(function () {
        io.to("room" + model.getModelId()).emit("updatePot", model.getPot());

        var hand = [model.getCurrentPlayer().getHand(),
      model.getScoreForChar(model.getCurrentPlayer().getHand()[0]), model.getScoreForChar(model.getCurrentPlayer().getHand()[1]), ];

        io.to("room" + model.getModelId()).emit("newGameRound", hand, model.getDealerIndex());

    }, 3000);

}

function sendMessage(roomId, message) {
    io.to("room" + roomId).emit("msg", message);
}
function sendGameOver(roomId, state, playerId) {
    io.to("room" + roomId).emit("gameOver", state, playerId);
}

function startGameForRoomId(roomId) {
        console.log("raum" + roomId);
        var room = io.sockets.adapter.rooms["room" + roomId],
            numberOfPlayers = room.length;

        console.log("started game of " + numberOfPlayers);

        //remove from hosts array

        for (var i = 0; i < hosts.length; i++) {
            if (hosts[i][0] == "room" + roomId) {
                games[roomId].startGame(hosts[i][4]);
                io.to("room" + roomId).emit("start", hosts[i][4], CHIPS_PER_PL, games[roomId].getDealerIndex(), games[roomId].players.indexOf(games[roomId].getCurrentPlayer()));
                hosts.splice(i, 1);
                break;
            }
        }

    }



function initModel(chipsPerPlayer, language) {

    var dP = new DataProvider();
    var model = new GameModel(dP, language, chipsPerPlayer, games.length);

    model.setShowTilesListener(showTiles);
    model.setOnPreFlopListener(preFlop);
    model.setOnFlopListener(flop);
    model.setOnTurnListener(turn);
    model.setOnRiverListener(river);
    model.setOnShowdownListener(showdown);
    model.setCurrentPlayerListener(onChangedPlayer);
    model.setOnPlayerLeftListener(onPlayerLeft);
    model.setPlayersChipstackUpdatedListener(onChipstackUpdated);
    model.setOnNewGameRoundListener(setupNewGameRound);
    model.setMessageListener(sendMessage);
    model.setGameOverListener(sendGameOver);
    games.push(model);

}