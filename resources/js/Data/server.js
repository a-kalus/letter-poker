/* eslint-env node */
var app = require('express')();
var exp = require('express');
var http = require('http').Server(app);
var io = require('socket.io')(http);
var port = process.env.PORT || 3000;
var path = require('path');
let waitingPlayer;
let playerIndex=-1;

/*app.get('/', function (req, res) {
    res.sendFile(path.resolve('../../../index.html'));
});*/

app.use(exp.static(path.resolve('../../../')));

io.on('connection', function (socket) {
    /*socket.on('chat message', function(msg){
      io.emit('chat message', msg);
    });*/
    
    playerIndex++;
    socket.emit('id',playerIndex);
     socket.on('id', (playerIndex) => io.emit('msg',playerIndex));
    socket.on('check', (pos) => io.emit('check', pos));
    
    
/*
    if (waitingPlayer) {
        //new RpsGame(waitingPlayer, sock);
        waitingPlayer = null;
    } else {
        waitingPlayer = socket;
        socket.emit('msg', 'You are waiting for a second player');
    }*/
});

http.listen(port, function () {
    console.log('listening on *:' + port);
});