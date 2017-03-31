#Projektbeschreibung:

Letter Poker ist ein Online-Multiplayerspiel, das Spielelemente von Scrabble oder Words With Friends mit Poker vereint. Dabei wird Poker nach dem Texas Hold‘em Prinzip (https://de.wikipedia.org/wiki/Texas_Hold%E2%80%99em) gespielt, mit dem Unterschied, dass die 52 Karten durch 100 Scrabble- typische Buchstabensteine (Ein Spielstein enthält einen Buchstaben und einen Wert, der sich nach dem Vorkommen des Buchstabens im Alphabet richtet) ersetzt werden.
Der User kann zu Beginn entweder als Host eine neue Pokerrunde eröffnen oder sich einer bestehenden, noch nicht gestarteten Runde anschließen. Diese Runden werden in einer Übersicht angezeigt. Sobald zwei Spieler in einer Runde gelistet sind, kann der Host das Spiel starten. Bei zehn Spielern wird automatisch gestartet.
Das Spiel verläuft in vier Wettrunden, analog zu den Texas Hold’em Wettrunden (siehe: https://de.wikipedia.org/wiki/Texas_Hold%E2%80%99em#Die_vier_Wettrunden). Wenn es zum Showdown kommt, müssen die Spieler aus den jeweiligen Pokerhand- und Community-Buchstaben ein Wort bilden. Es wird überprüft ob das Wort gültig ist (existent und bildbar). Für ein ungültiges Wort gibt es keine Punkte. Der Spieler mit der höchsten Punktzahl erhält den Pott und die nächste Runde startet. Wenn ein Spieler den gesamten Pott hat endet das Spiel.

## Testing

Die Anwendung ist unter http://132.199.139.24:23698/ spielbar.

Um Letter Poker zu testen, einfach das Repository clonen und folgendermaßen vorgehen:

npm install express
npm install socket.io
npm install xmlhttprequest

per Konsolenbefehl node --harmony server.js oder noder server.js starten

## Anforderungen 
"express": "^4.15.2",
"socket.io": "^1.7.3",
"xmlhttprequest":"^1.8.0"

## Screenshot des aktuellen Stands
![2017-03-31_12-16-06](https://raw.githubusercontent.com/UniRegensburg/letter-poker/master/Doku/win.png?token=AM2QuAevB9FkVP2iFwYKe0KMidsNBGMNks5Y5_e-wA%3D%3D)

