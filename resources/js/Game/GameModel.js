/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameModel = function () {
    "use strict";
    var that = {},
        letterStack = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ__",
        ONE_POINT_CHARS = "AEILNORSTU",
        TWO_POINT_CHARS = "DG",
        THREE_POINT_CHARS = "BCMP",
        FOUR_POINT_CHARS = "FHVWY",
        FIVE_POINT_CHARS = "K",
        EIGHT_POINT_CHARS = "JX",
        TEN_POINT_CHARS = "QZ",
        community = Array(5),
        players = [],
        currentPlayerIndex,
        smallBlind = 10,
        pot = 0,
        bigBlind = 10;

    function drawLetter() {
        var r = Math.floor((Math.random() * letterStack.length));
        var c = letterStack.charAt(r)
        letterStack = letterStack.slice(0, r) + letterStack.slice(r + 1);
        return c;
    }

    function setCommunity() {
        for (var i = 0; i <= community.length - 1; i++) {
            community[i] = drawLetter();
        }
    }

    function initPlayers(numberOfPlayers) {
        for (var i = 0; i < numberOfPlayers; i++) {
            var p = new LetterPoker.GameModel.Player(i + 1);
            p.setHand(drawLetter(), drawLetter());
            players.push(p);

        }

        currentPlayerIndex = 0;
        players[getPreviousPlayerInIndex(currentPlayerIndex)].setlastPlayerToMove();
        console.log("last Player to move is Player " + getPreviousPlayerInIndex(currentPlayerIndex));

    }

    function preFlop() {
        setCommunity();


    }

    function flop() {

    }

    function turn() {

    }

    function river() {

    }

    function nextPlayer(playersIn) {
        if (currentPlayerIndex < players.length - 1) {

            currentPlayerIndex++;

        } else {
            currentPlayerIndex = 0;
        }

        if (players[currentPlayerIndex].getIfOut() == true) {

            if (playersIn != 0) {
                console.log("Player " + currentPlayerIndex + " must be skipped!")
                nextPlayer(playersIn - 1);
            } else {
                console.log("No player is in!")
            }
        }

    }

    function getCurrentPlayer() {
        return players[currentPlayerIndex];
    }

    function onFold() {
        players[currentPlayerIndex].setOut();
        console.log("Player " + currentPlayerIndex + " is out!")
        nextPlayer(players.length);
        console.log("Player " + currentPlayerIndex + " is on turn")
    }

    function onCheck() {
        players[currentPlayerIndex].changeChipStack(-(smallBlind + bigBlind));
        pot = pot + smallBlind + bigBlind;
        console.log("Player " + currentPlayerIndex + " bets " + smallBlind + bigBlind + " . Pot: " + pot);
        nextPlayer(players.length);
        console.log("Player " + currentPlayerIndex + " is on turn")

    }

    function onRaise(input) {
        players[getPreviousPlayerInIndex(currentPlayerIndex)].setlastPlayerToMove(true);
        console.log("last Player to move is Player " + getPreviousPlayerInIndex(currentPlayerIndex));
        bigBlind = bigBlind + input;
        onCheck();

    }

    function getCommunity() {
        return community;
    }

    function getPreviousPlayerInIndex(i) {
        if (i > 0) {
            var j = i - 1;
            if (players[j].getIfOut()==false) {
                return j;
            }
            return getPreviousPlayerInIndex(j)
        }
        return getPreviousPlayerInIndex(players.length);
    }

    function getPlayersStillInCount() {
        var count = 0;
        for (var i = 0; i < players.length - 1; i++) {
            if (!players[i].getIfOut) {
                count++;
            }

            return count;
        }

    }

    function getScoreForChar(char) {
        if (ONE_POINT_CHARS.indexOf(char) != -1) {
            return 1;
        }
        if (TWO_POINT_CHARS.indexOf(char) != -1) {
            return 2;
        }
        if (THREE_POINT_CHARS.indexOf(char) != -1) {
            return 3;
        }
        if (FOUR_POINT_CHARS.indexOf(char) != -1) {
            return 4;
        }
        if (FIVE_POINT_CHARS.indexOf(char) != -1) {
            return 5;
        }
        if (EIGHT_POINT_CHARS.indexOf(char) != -1) {
            return 8;
        }
        if (TEN_POINT_CHARS.indexOf(char) != -1) {
            return 10;
        }
        return 0;

    }
    that.players = players
    that.initPlayers = initPlayers;
    that.drawLetter = drawLetter;
    that.setCommunity = setCommunity;
    that.getCommunity = getCommunity;
    that.getCurrentPlayer = getCurrentPlayer;
    that.onFold = onFold
    that.onCheck = onCheck
    that.onRaise = onRaise
    that.preFlop = preFlop
    that.flop = flop
    that.turn = turn
    that.river = river
    return that;
};