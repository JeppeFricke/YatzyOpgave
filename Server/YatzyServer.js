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
export let gameid = 0; // opdateret inde i player

// let player = null;
const players = new Map();
//----------------------------------
// const game = new Yatzy();

app.post('/lobby', (req, res) => {
    let name = req.body.Brugernavn;
    req.session.Brugernavn = name;
   let player = new Player(name,gameid)
    players.set(gameid,player)
    gameid++;
    req.session.gameid = gameid;
    res.redirect('/lobby');
});

// send player results.

app.get('/lobby', (req, res) => {
    for (let i = 0; i < players.size; i++) {
        res.render('Lobby', {name: players.get(i).name, totalScore: players.get(i).score});
    }
})

app.get('/api/state', (req, res) => {

    //burde gerne få fat i den specifikke spiller ved at bruge gameid
    const g = players.get(gameid).player
    let name = req.session.Brugernavn || null;

    res.json({
        player: {name},
        values: g.getValues(),
        throwCount: g.getThrowCount(),
        results: g.getResults(),
        sum: g.getSum(),
        total: g.getTotal()
    });
});

app.post('/game', (req, res) => {
    const holds = req.body.holds;

    if (holds.length !== 5) {
        return res.status(400).send("holds skal have 5 booleans")
    }

    const values = players.get(gameid).throwDice(holds);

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

