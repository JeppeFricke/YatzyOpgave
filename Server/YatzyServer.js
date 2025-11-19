import express from 'express';
import sessions from 'express-session';
import path from 'path';
import {Yatzy} from "./Logik.js";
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

//muligvis unødvendig ---------------
let nextId = 1; // opdateret inde i player
const players = new Map();
//----------------------------------

function getCurrentPlayer(req) {
    const playerId = req.session.playerId;
    if (!playerId) return null;
    return players.get(playerId) || null;
}

app.post('/lobby', (req, res) => {
    let name = req.body.Brugernavn;
    req.session.Brugernavn = name;
    //Let gameId
   let player = new Player(name,gameid)
    players.set(name,player.playerid)
    res.redirect('/lobby');
   //id = req.session.playerId
});

// send player results.
app.get('/lobby', (req, res) => {
    res.render('Lobby', {name: game.playerResults[0].name, totalScore: game.getTotal()});
})

app.get('/api/state', (req, res) => {
    let name = req.session.Brugernavn || null;

    res.json({
        player: {name},
        values: game.getValues(),
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal()
    });
});

app.post('/game', (req, res) => {
    const holds = req.body.holds;

    if (holds.length !== 5) {
        return res.status(400).send("holds skal have 5 booleans")
    }

    const values = game.throwDice(holds);

    res.json({
        values,
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal(),
    });
});

app.get('/game', (req, res) => {
    const name = req.session.Brugernavn
    if (!name) {
        return res.redirect('/lobby')
    }
    res.render('Game', {name})
})

app.post('/api/result', (req, res) => {
    const {index} = req.body;

    game.opdPlayerResult(index);

    res.json({
        values: game.getValues(),
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal(),
    });
});

app.post('/api/reset-throw', (req, res) => {
    game.resetThrowCount();
    res.json({
        throwCount: game.getThrowCount(),
    });
});
//muligvis skrive en metode ligesom reset throw med holds

app.listen(port, host, () => console.log('Lytter på port ' + port + ' ...'));

