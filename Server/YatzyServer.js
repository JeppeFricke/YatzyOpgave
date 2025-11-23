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
    sumArray = sumArray.sort((a, b) =>  a.sum + b.sum )
    res.render('Lobby', {sumArray});
})

app.get('/api/state', (req, res) => {
    const currentPlayer = getCurrentPlayer(req)

    res.json({
        player: currentPlayer.getName(), //{name}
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

    res.json({
        values: currentPlayer.game.getValues(),
        throwCount: currentPlayer.game.getThrowCount(),
        results: currentPlayer.game.getResults(),
        sum: currentPlayer.game.getSum(),
        total: currentPlayer.game.getTotal(),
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

