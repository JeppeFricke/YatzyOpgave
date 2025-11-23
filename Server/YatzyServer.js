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

function gameOver(player){
    return player.playerResults.every(p => p.setFixed);
}
//returner spiller tilbage til lobby efter færdiggjortspil
app.get('/game',(req,res =>{
    const player = getCurrentPlayer(req);

    if(gameOver(player)){
        return res.redirect('/lobby');
    }
    return res.render('game',{player});
}));

// send player results.
app.get('/lobby', (req, res) => {
    let sumArray = [];
    for (const player of players.values()) {
        sumArray.push({playername: player._name, sum: player.game.getTotal()})
    }
    sumArray = sumArray.sort((a, b) =>  a.sum - b.sum )
    res.render('Lobby', {sumArray});
})

app.get('/api/state', (req, res) => {
    const g = getCurrentPlayer(req)
    // let name = req.session.Brugernavn || null;

    res.json({
        player: g.name(),//{name}
        values: g.getValues(),
        throwCount: g.getThrowCount(),
        results: g.getResults(),
        sum: g.getSum(),
        total: g.getTotal(),
        holds: g.getHolds(),

    });
});

app.post('/game', (req, res) => {
    const values = getCurrentPlayer(req).throwDice();
    const game = getCurrentPlayer(req);

    res.json({
        values,
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal(),
    });
});

app.get('/game', (req, res) => {
    const name = getCurrentPlayer(req)._name;
    if (!name) {
        return res.redirect('/lobby')
    }
    res.render('Game', {name})
})

app.post('/api/result', (req, res) => {
    const {index} = req.body;
    const game = getCurrentPlayer(req);
    game.opdPlayerResult(index);
    const {indexx} = req.body;
    game.setHolds(indexx);

    res.json({
        values: game.getValues(),
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal(),
    });
});

app.post('/api/reset-throw', (req, res) => {
    const game = getCurrentPlayer(req);
    game.resetThrowCount();
    res.json({
        throwCount: game.getThrowCount(),
    });
});
//muligvis skrive en metode ligesom reset throw med holds

app.listen(port, host, () => console.log('Lytter på port ' + port + ' ...'));

