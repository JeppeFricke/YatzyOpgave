import express from 'express';
import sessions from 'express-session';
import path from 'path';
import {fileURLToPath} from 'url';
import {Player} from "./Player.js";

const app = express();

const host = 'localhost';
const port = 8000;
//http://localhost:8000/lobby

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("views", path.join(__dirname, "../views"));
app.set('view engine', 'pug');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, '../Views')));
app.use(express.static(path.join(__dirname, '../Klient')));
app.use(express.static(path.join(__dirname, '../Server')));
app.use(express.static(__dirname + '/filer'));
app.use(sessions({secret: 'hemmelig', saveUninitialized: true, cookie: {maxAge: 1000 * 60 * 20}, resave: false}));

export let gameid = 0;

const players = new Map();

const highscores = new Map();

app.post('/lobby', (req, res) => {
    let name = req.body.Brugernavn;
    req.session.Brugernavn = name;
    let player = new Player(name, gameid)
    players.set(gameid, player)
    req.session.gameid = gameid;
    gameid++;
    res.redirect('/lobby');
});

 function getCurrentPlayer(req) {
    const playerid = req.session.gameid;
    if (playerid == null) return null;
    return players.get(playerid) || null;
}

// Player scoreliste på lobby
app.get('/lobby', (req, res) => {
    const name = req.session.Brugernavn;

    // Konverter highscores Map til et array
    let highscoreArray = [];
    for (const [playername, bestScore] of highscores.entries()) {
        highscoreArray.push({playername, score: bestScore});
    }

    // Sortér arrayet efter score
    highscoreArray = highscoreArray.sort((a, b) => b.score - a.score);

    res.render('Lobby', {name, highscoreArray});
})

app.get('/api/state', (req, res) => {
    const currentPlayer = getCurrentPlayer(req)

    res.json({
        player: currentPlayer.getName(),
        throwCount: currentPlayer.game.getThrowCount(),
        results: currentPlayer.game.getResults(),
        sum: currentPlayer.game.getSum(),
        total: currentPlayer.game.getTotal(),
        holds: currentPlayer.game.getHolds(),
    });
});

app.post('/game', (req, res) => {
    const values = getCurrentPlayer(req).game.throwDice();
    const currentPlayer = getCurrentPlayer(req);

    res.json({
        values,
        throwCount: currentPlayer.game.getThrowCount(),
        results: currentPlayer.game.getResults(),
        sum: currentPlayer.game.getSum(),
        total: currentPlayer.game.getTotal(),
    });
});

app.get('/game', (req, res) => {
    const currentPlayer = getCurrentPlayer(req);

    if (!currentPlayer) {
        return res.redirect('/lobby')
    }

    const name = currentPlayer._name
    res.render('Game', {name})
})


app.post('/api/result', (req, res) => {
    const {index} = req.body;
    const currentPlayer = getCurrentPlayer(req);
    currentPlayer.game.opdPlayerResult(index);
    const over= currentPlayer.checkGameOver(index);

    if (over) {
        const name = currentPlayer.getName();
        const score = currentPlayer.game.getTotal();

        const currentBest = highscores.get(name) ?? 0;
        if (score > currentBest) {
            highscores.set(name, score);
        }

        currentPlayer.newGame();
    }

    res.json({
        values: currentPlayer.game.getValues(),
        throwCount: currentPlayer.game.getThrowCount(),
        results: currentPlayer.game.getResults(),
        sum: currentPlayer.game.getSum(),
        total: currentPlayer.game.getTotal(),
        gameover: over, //sender gameover state med hver gang.
    });
});

app.post('/api/holds', (req, res) => {
    const { index } = req.body;
    const currentPlayer = getCurrentPlayer(req);
    currentPlayer.game.setHolds(index);

    res.json({
        holds: currentPlayer.game.getHolds(),
        values: currentPlayer.game.getValues()
    });
});

app.post('/api/reset-round', (req, res) => {
    const currentPlayer = getCurrentPlayer(req);
    currentPlayer.game.resetThrowCount();
    currentPlayer.game.resetHolds();

    res.json({
        throwCount: currentPlayer.game.getThrowCount(),
        holds: currentPlayer.game.getHolds()
    });
});

app.listen(port, host, () => console.log('Lytter på port ' + port + ' ...'));

