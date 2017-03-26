/* eslint-env browser */
/* global server */

GameModel = function (dataProvider, language, chips, modelId) {
    "use strict";
    var that = {},
        letterStack = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ", //add joker tiles
        ONE_POINT_CHARS = "AEILNORSTU",
        TWO_POINT_CHARS = "DG",
        THREE_POINT_CHARS = "BCMP",
        FOUR_POINT_CHARS = "FHVWY",
        FIVE_POINT_CHARS = "K",
        SIX_POINT_CHARS = "",
        EIGHT_POINT_CHARS = "JX",
        TEN_POINT_CHARS = "QZ",
        CHIPS_PER_PLAYER = chips,
        Player = require('./Player.js'),

        community = Array(5),
        players = [],

        currentPlayerIndex,
        dealerIndex,

        bettingRound = 0,
        sidePot = 0,
        pot = 0,
        standardBlind = 10,
        blind = standardBlind,
        raisedBlind = 0,
        allPlayersAllin = false,
        raiseDisabled = false,

        onPreFlopped,
        onFlopped,
        onTurned,
        onRivered,
        onShowdown,
        sendMessage,
        onChangedPlayer,
        onPlayerLeft,
        onChipstackUpdated,
        onNewGameRound,
        disableRaise;

    if (language == "de") {
        letterStack = "AAAAABBCCDDDDEEEEEEEEEEEEEEEFFGGGHHHHIIIIIIJKKLLLMMMMNNNNNNNNNOOOPQRRRRRRSSSSTTTTTTUUUUUUVWXYZ", //add joker tiles
            ONE_POINT_CHARS = "ADEINRSTU",
            TWO_POINT_CHARS = "GHLO",
            THREE_POINT_CHARS = "BMWZ",
            FOUR_POINT_CHARS = "CFKP",
            FIVE_POINT_CHARS = "",
            SIX_POINT_CHARS = "ÄJÜV",
            EIGHT_POINT_CHARS = "ÖX",
            TEN_POINT_CHARS = "QY";
    }

    function startGame(nameList) {
        initPlayers(nameList);
        setCommunity();
        nextBettingRound();
        onChangedPlayer(that, currentPlayerIndex);

    }

    function drawLetter() {
        var r = Math.floor((Math.random() * letterStack.length));
        var c = letterStack.charAt(r)
        letterStack = letterStack.slice(0, r) + letterStack.slice(r + 1);
        return c;
    }

    function setCommunity() {
        community = Array(5);
        for (var i = 0; i < community.length; i++) {
            community[i] = drawLetter();
        }

    }

    function initPlayers(nameList) {
        var numberOfPlayers = nameList.length
        for (var i = 0; i < numberOfPlayers; i++) {
            var p = new Player(nameList[i], CHIPS_PER_PLAYER);
            p.setHand(drawLetter(), drawLetter());
            players.push(p);

        }
        //setRandom?
        currentPlayerIndex = 0;
        dealerIndex = getIndexOfFinalPlayer(currentPlayerIndex, 0);
        console.log("DEALER: " + dealerIndex)
        players[dealerIndex].setlastPlayerToMove(true);


    }

    function getDealerIndex() {
        return dealerIndex;
    }

    function preFlop() {

        onPreFlopped(that);
        console.log("preFlop")

    }

    function flop() {
        blind = 0;
        onFlopped(that);
        console.log("Flop")
    }

    function turn() {
        onTurned(that);
        console.log("Turn")

    }

    function river() {
        onRivered(that);
        console.log("River")

    }

    function showdown() {
        onShowdown(that);
        sendMessage(modelId, "Showdown!");
    }

    /**
     * Returns an array that contains the index of the player with the most valued word
     * and the players who got a word with the same value
     */
    function calcWinners(bettingPlayerIndexes) {
        var winningPlayersIndexes = [],
            highestWordValue = 0;
        //TODO: nächste Schleife überflüssig?
        if (bettingPlayerIndexes.length == 1) {
            winningPlayersIndexes.push(bettingPlayerIndexes[0]);
            return winningPlayersIndexes
        }
        for (var i = 0; i < bettingPlayerIndexes.length; i++) {

            var wordVal = getWordValue(players[bettingPlayerIndexes[i]].getWord(), bettingPlayerIndexes[i]);

            if (winningPlayersIndexes.length == 0) {
                winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                highestWordValue = wordVal;
            } else {

                if (wordVal > highestWordValue) {
                    winningPlayersIndexes = [];
                    highestWordValue = wordVal;
                    winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                } else {
                    if (wordVal == highestWordValue) {
                        winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                    }
                }
            }
        }
        return winningPlayersIndexes;
    }

    function getWordValue(word, playerIndex) {

        var c1 = players[playerIndex].getHand()[0],
            c2 = players[playerIndex].getHand()[1];
        console.log("Player " + playerIndex + "s Hand is " + c1 + c2)
        if (validCombination(word, c1, c2) == false) {
            return 0;
        }

        var value = 0;
        for (var i = 0; i < word.length; i++) {
            value += getScoreForChar(word.charAt(i));
        }

        return value;

    }

    /**
     * Determines the player who is next and saves his index in currentPlayerIndex.
     * Informs the listener that this player is on turn now.
     */

    function nextPlayer(playersIn) {
        console.log("Player " + currentPlayerIndex + "s chipstack: " + players[currentPlayerIndex].getChipStack());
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
        onChangedPlayer(that, currentPlayerIndex);
    }


    function onFold() {
        if (bettingRound > 4) {
            return;
        }
        if (bettingRound <= 1) {
            //players[currentPlayerIndex].changeChipStack(-blind);
            //pot = pot + blind;;
            dealChips(blind, 0);
        }

        players[currentPlayerIndex].setOut();
        sendMessage(modelId, players[currentPlayerIndex].getName() + " is out!");
        console.log("Player " + currentPlayerIndex + " is out!")
        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        onPlayerLeft(modelId, currentPlayerIndex);

        if (getBettingPlayerIndexes().length == 0) {
            initNextGameRound();
        } else {

            if (players[currentPlayerIndex].getIflastPlayerToMove()) {
                console.log("Player " + currentPlayerIndex + " is final Player -> nextbettinground");
                adjustFinalPlayer();
                nextBettingRound();
            } else {
                nextPlayer(players.length);
                skipAllInPlayers();
                console.log("Player " + currentPlayerIndex + " is on turn");
            }
        }
    }

    function onCheck() {
        if (bettingRound > 4) {
            return;
        }


        dealChips(blind + raisedBlind, players[currentPlayerIndex].getAmountBetted());

        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        console.log("Player " + currentPlayerIndex + " checks " + parseInt(blind + raisedBlind) + " . Pot: " + pot);
        sendMessage(modelId, players[currentPlayerIndex].getName() + " checks " + parseInt(blind + raisedBlind));


        if (players[currentPlayerIndex].getIflastPlayerToMove() == true) {
            console.log("Player " + currentPlayerIndex + " is final Player -> nextbettinground");
            nextBettingRound();
        } else {
            nextPlayer(players.length);
            skipAllInPlayers();
            console.log("Player " + currentPlayerIndex + " is on turn");
        }

    }

    function dealChips(toPay, plBetted) {
        var plChips = players[currentPlayerIndex].getChipStack();
        toPay = toPay - plBetted;
        //var plBetted = players[currentPlayerIndex].getAmountBetted();
        //var toPay = blind + raisedBlind - plBetted;

        if (plChips <= toPay) {
            disableRaise();
            pot = pot + plChips;
            players[currentPlayerIndex].changeChipStack(-plChips);
            //players[currentPlayerIndex].forceAllIn();
            //console.log("Player " + currentPlayerIndex + " forcedallin is " + players[currentPlayerIndex].getForcedAllIn())
        } else {
            pot = pot + toPay;
            players[currentPlayerIndex].changeChipStack(-toPay);
        }
    }



    function onRaise(input) {
        if (bettingRound > 4) {
            return;
        }
        adjustFinalPlayer();

        raisedBlind = raisedBlind + parseInt(input);
        //TODO: dealchips statt unteren 2 zeilen
        pot = pot + blind + raisedBlind - players[currentPlayerIndex].getAmountBetted();
        players[currentPlayerIndex].changeChipStack(-(blind + raisedBlind) + players[currentPlayerIndex].getAmountBetted());

        console.log("Player " + currentPlayerIndex + " raises by " +
            parseInt(input) + " . Pot: " + pot);
        sendMessage(modelId, players[currentPlayerIndex].getName() + " raises by " + parseInt(input));
        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        nextPlayer(players.length);
        skipAllInPlayers();
        console.log("Player " + currentPlayerIndex + " is on turn");

    }



    function skipAllInPlayers() {
        var i = getBettingPlayerIndexes().length;
        while (players[currentPlayerIndex].getAllIn() && (i > 0)) {
            nextPlayer(players.length);
            i--;
            if (i == 0) {
                allPlayersAllin = true;

            }
        }
    }

    function lookUpWord(id) {

        if (dataProvider.wordExists() == false) {
            players[id].setWord(players[id].getWord() + "(>invalid word<)");
        }
        onWordEvaluated(id);
    }

    function onWordEvaluated(id) {
        console.log("player" + id + "s word " + players[id].getWord())
        var wait = false;
        for (var i=0; i < getBettingPlayerIndexes().length; i++) {
             console.log("player" + getBettingPlayerIndexes()[i] + "s word " + players[getBettingPlayerIndexes()[i]].getWord())
            if (players[getBettingPlayerIndexes()[i]].getWord() === "") {
                wait = true;
            }
        }
        if(wait==false){onAllWordsLoggedIn();}
        
    }

    /**
     * Necessary because german nouns start uppercase and the german wiktionary is case sensitive
     */
    function lookUpWordCapitalized(id) {
        if (dataProvider.wordExists() == false) {
            var lowerCaseQuery = players[id].getWord().toLowerCase();
            dataProvider.update(lookUpWord, lowerCaseQuery, language, id);
        } else {
            onWordEvaluated(id);
        }

    }

    /**
     * handles word input. If the chosen language is german, the query will be checked with the first letter capitalized
     * before the word gets looked up in lowercase (as usual)
     */
    function onWordInput(input, id) {

        if (bettingRound != 5) {
            return;
        }
        players[id].setWord(input);

        if (language != "de") {
            dataProvider.update(lookUpWord, input.toLowerCase(), language, id);
        } else {
            input = input.toLowerCase();
            input = input.charAt(0).toUpperCase() + input.slice(1);
            console.log("input " + input);
            dataProvider.update(lookUpWordCapitalized, input, language, id);
        }


    }

    function onAllWordsLoggedIn() {
        var winners = calcWinners(getBettingPlayerIndexes()),
            winMessage = "Pot goes to: ";

        dealWinners(winners, winMessage);

        initNextGameRound();

    }

    function dealWinners(winners, winMessage) {
        var dealt = 0;
        if (winners.length < 1) {
            console.log("no winner?");
            return;
        }
        for (var i = 0; i < winners.length; i++) {
            var win = pot;
            if (players[winners[i]].getAllIn() == true) {
                console.log("player was all in")
                win = (getWinForAllinPl(players[winners[i]]) + sidePot);
                if (win > pot) {
                    console.log("win " + win + " > " + "pot" + pot)
                    win = pot;
                }
            }
            console.log(players[winners[i]].getName() + "is a winner, wins " + (Math.round(win / winners.length)) + " minus Contribution of " + players[winners[i]].getPotContribution());

            players[winners[i]].changeChipStack(Math.round(win / winners.length));
            dealt += Math.round(win / winners.length);
            winMessage = winMessage + players[winners[i]].getName() + ", "
            onChipstackUpdated(modelId, winners[i], players[winners[i]].getChipStack());

        }

        sidePot = pot - dealt;
        if (sidePot != 0) {
            handleSidePot(winners);
            winMessage = winMessage + "The Rest of " + sidePot + " remains in the Pot."
        }
        sendMessage(modelId, winMessage);

    }

    function handleSidePot(winners) {
        console.log("SidePot: " + sidePot);
        var notAllinPls = [];
        for (var j = 0; j < winners.length; j++) {
            if (players[winners[j]].getAllIn() == false) {
                notAllinPls.push(winners[j]);
            }
        }
        if (notAllinPls.length != 0) {
            pot = sidePot;
            dealWinners(notAllinPls, "sidepot of " + sidePot + " goes to:");

        } else {
            var runnerUps = [];
            for (var i = 0; i < getBettingPlayerIndexes().length; i++) {
                if (winners.indexOf(getBettingPlayerIndexes()[i]) == -1) {
                    runnerUps.push(getBettingPlayerIndexes()[i]);
                }
            }
            if (runnerUps.length == 0) {
                console.log("SidePot of " + sidePot + " remains in the pot");
            } else {
                pot = sidePot;
                dealWinners(calcWinners(runnerUps), "sidepot of " + sidePot + " goes to:")
            }
        }
    }

    function getWinForAllinPl(player) {
        var win = 0;
        for (var i = 0; i < players.length; i++) {
            console.log("Player " + i + " contributed " + players[i].getPotContribution())
            if (players[i].getPotContribution() > player.getPotContribution()) {
                win = win + player.getPotContribution();
                console.log("becomes" + player.getPotContribution())
            } else {
                win = win + players[i].getPotContribution();
            }
        }
        return win;
    }

    function initNextGameRound() {
        bettingRound = 1,
            pot = sidePot,
            //sidePot = 0,
            blind = standardBlind,
            raisedBlind = 0,
            raiseDisabled = false,
            allPlayersAllin = false;

        var playersLeft = [];
        for (var i = 0; i < players.length; i++) {
            players[i].onNextGameRound();
            players[i].setHand(drawLetter(), drawLetter());

            if (players[i].getChipStack() > 0) {
                playersLeft.push(i);

            }
        }
        if (playersLeft.length == 1) {
            onGameOver(playersLeft[0]);
            return;
        }

        currentPlayerIndex = dealerIndex;
        nextPlayer(players.length);
        dealerIndex = currentPlayerIndex;
        nextPlayer(players.length);
        adjustFinalPlayer();

        setCommunity();
        onNewGameRound(that);

    }

    function onGameOver(index) {
        sendMessage(modelId, "CONGRATULATIONS" + players[index].getName() + "! You have won the game!")
    }

    function getCommunity() {
        return community.slice();
    }



    /**
     * Returns the betting player on the dealer's left
     */
    function getFirstPosition(playersIn, dealer) {
        var firstPos;
        if (dealer < players.length - 1) {
            firstPos = dealer + 1;

        } else {
            firstPos = 0;
        }

        if (players[firstPos].getIfOut() == true) {
            if (playersIn != 0) {
                return getFirstPosition(playersIn - 1, firstPos);
            } else {
                console.log("No player is in!")
            }
        }
        return firstPos;
    }

    //get index of the player who ends the round
    function getIndexOfFinalPlayer(index, iterations) {
        if (iterations > players.length) {
            console.log("All players all in");
            allPlayersAllin = true;
            return index;
        }

        if (index > 0) {
            var j = index - 1;
            if (players[j].getIfOut() == false) {
                if (bettingRound > 4) {
                    return j;
                } else {
                    if (players[j].getAllIn() == false) {
                        return j;
                    }
                }

            }
            return getIndexOfFinalPlayer(j, iterations + 1);
        }
        return getIndexOfFinalPlayer(players.length, iterations + 1);
    }

    //rechooses the player who ends the round
    function adjustFinalPlayer() {
        for (var i = 0; i < players.length; i++) {
            players[i].setlastPlayerToMove(false);
        }
        players[getIndexOfFinalPlayer(currentPlayerIndex, 0)].setlastPlayerToMove(true);
    }

    function getBettingPlayerIndexes() {
        var list = [];
        for (var i = 0; i < players.length; i++) {
            if (players[i].getIfOut() == false) {
                list.push(i);
            }
        }
        return list;
    }

    /**
     * Returns whether the query is a combination of the community letters and char1 and char2
     */
    function validCombination(query, char1, char2) {
        var possibleLetters = getCommunity();
        possibleLetters.push(char1);
        possibleLetters.push(char2);
        possibleLetters = possibleLetters.toString();

        query = query.toUpperCase();
        for (var i = 0; i < query.length; i++) {
            if (possibleLetters.indexOf(query.charAt(i)) === -1) {
                return false;
            }
            possibleLetters = possibleLetters.replace(query.charAt(i), " ");
        }
        return true;
    }

    function onUncalledHands() {
        var winMessage = "Uncalled Hands! Pot goes to: Player ";
        var winners = [getBettingPlayerIndexes()[0]];
        dealWinners(winners, winMessage);
        //players[getBettingPlayerIndexes()[0]].changeChipStack(pot);
        //onChipstackUpdated(getBettingPlayerIndexes()[0], players[getBettingPlayerIndexes()[0]].getChipStack());
        //sendMessage("Due >>Uncalled Hands<< the pot goes to Player " + getBettingPlayerIndexes()[0]);
        initNextGameRound();

    }

    function nextBettingRound() {
        bettingRound++;
        raisedBlind = 0;
        raiseDisabled = false;
        currentPlayerIndex = getFirstPosition(players.length, dealerIndex);
        skipAllInPlayers();
        adjustFinalPlayer();
        onChangedPlayer(that, currentPlayerIndex);

        for (var i = 0; i < players.length; i++) {
            players[i].onNextBettingRound();
        }

        if (getBettingPlayerIndexes().length == 1) {
            onUncalledHands();
            return;
        }

        switch (bettingRound) {
        case 1:
            preFlop();
            break;
        case 2:
            flop();
            break;
        case 3:
            turn();
            break;
        case 4:
            river();
            break;
        case 5:
            showdown();
            break;
        default:
            break;
        }

        if (allPlayersAllin && (bettingRound < 5)) {
            nextBettingRound();
        }

    }

    function getScoreForChar(char) {
        if (ONE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 1;
        }
        if (TWO_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 2;
        }
        if (THREE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 3;
        }
        if (FOUR_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 4;
        }
        if (FIVE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 5;
        }
        if (SIX_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 5;
        }
        if (EIGHT_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 8;
        }
        if (TEN_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 10;
        }
        return 0;

    }


    function getPot() {
        return pot;
    }


    function getCurrentPlayer() {
        return players[currentPlayerIndex];
    }

    function getModelId() {
        return modelId;
    }

    function setCurrentPlayerListener(listener) {
        onChangedPlayer = listener;
    }

    function setMessageListener(listener) {
        sendMessage = listener;
    }

    function setOnPreFlopListener(listener) {
        onPreFlopped = listener
    }

    function setOnFlopListener(listener) {
        onFlopped = listener
    }

    function setOnTurnListener(listener) {
        onTurned = listener
    }

    function setOnRiverListener(listener) {
        onRivered = listener
    }

    function setOnShowdownListener(listener) {
        onShowdown = listener
    }

    function setOnPlayerLeftListener(listener) {
        onPlayerLeft = listener;
    }

    function setPlayersChipstackUpdatedListener(listener) {
        onChipstackUpdated = listener;
    }

    function setOnNewGameRoundListener(listener) {
        onNewGameRound = listener;
    }

    function setOnAllinListener(listener) {
        disableRaise = listener;
    }

    that.getDealerIndex = getDealerIndex;
    that.players = players;
    that.startGame = startGame;
    that.onFold = onFold;
    that.onCheck = onCheck;
    that.onRaise = onRaise;
    that.onWordInput = onWordInput;
    that.getCommunity = getCommunity;
    that.getCurrentPlayer = getCurrentPlayer;
    that.getPot = getPot;
    that.getScoreForChar = getScoreForChar;
    that.getModelId = getModelId;

    that.setOnAllinListener = setOnAllinListener;
    that.setOnPreFlopListener = setOnPreFlopListener;
    that.setOnFlopListener = setOnFlopListener;
    that.setOnTurnListener = setOnTurnListener;
    that.setOnRiverListener = setOnRiverListener;
    that.setOnShowdownListener = setOnShowdownListener;
    that.setOnPlayerLeftListener = setOnPlayerLeftListener;
    that.setOnNewGameRoundListener = setOnNewGameRoundListener;
    that.setPlayersChipstackUpdatedListener = setPlayersChipstackUpdatedListener;
    that.setCurrentPlayerListener = setCurrentPlayerListener;
    that.setMessageListener = setMessageListener;
    return that;
};
module.exports = GameModel;