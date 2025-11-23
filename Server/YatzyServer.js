import express from 'express';
import sessions from 'express-session';
import path from 'path';
import {fileURLToPath} from 'url';
import {Player} from "./Player.js";

const app = express();

const host = '192.168.0.148';
const port = 8000;
//http://192.168.0.148:8000/lobby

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
export let gameid = 0; // opdateret inde i player

// let player = null;
const players = new Map();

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
    if (playerid === null) return null;
    return players.get(playerid) || null;
}

// send player results.
app.get('/lobby', (req, res) => {
    let sumArray = [];
    for (const player of players.values()) {
        sumArray.push({playername: player._name, sum: player.game.getTotal()})
    }
    sumArray = sumArray.sort((a, b) =>  a.sum + b.sum )
    res.render('Lobby', {sumArray});
})

app.get('/api/state', (req, res) => {
    const g = getCurrentPlayer(req)

    res.json({
        player: g.getName(), //{name}
        throwCount: g.game.getThrowCount(),
        results: g.game.getResults(),
        sum: g.game.getSum(),
        total: g.game.getTotal(),
        holds: g.game.getHolds(),
    });
});

app.post('/game', (req, res) => {
    const values = getCurrentPlayer(req).game.throwDice();
    const game = getCurrentPlayer(req);

    res.json({
        values,
        throwCount: game.game.getThrowCount(),
        results: game.game.getResults(),
        sum: game.game.getSum(),
        total: game.game.getTotal(),
    });
});

app.get('/game', (req, res) => {
    const player = getCurrentPlayer(req);

    if (!player) {
        return res.redirect('/lobby')
    }

    const name = player._name
    res.render('Game', {name})
})

app.post('/api/result', (req, res) => {
    const {index} = req.body;
    const game = getCurrentPlayer(req);
    game.game.opdPlayerResult(index);

    res.json({
        values: game.game.getValues(),
        throwCount: game.game.getThrowCount(),
        results: game.game.getResults(),
        sum: game.game.getSum(),
        total: game.game.getTotal(),
    });
});

app.post('/api/holds', (req, res) => {
    const { index } = req.body;
    const game = getCurrentPlayer(req);
    game.game.setHolds(index);

    res.json({
        holds: game.game.getHolds(),
        values: game.game.getValues()
    });
});

app.post('/api/reset-round', (req, res) => {
    const game = getCurrentPlayer(req);
    game.game.resetThrowCount();
    game.game.resetHolds();
    res.json({
        throwCount: game.game.getThrowCount(),
        holds: game.game.getHolds()
    });
});

app.listen(port, host, () => console.log('Lytter på port ' + port + ' ...'));

