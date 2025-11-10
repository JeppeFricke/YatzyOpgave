import express from 'express';
import sessions from 'express-session';
import path from 'path';
import {Yatzy} from "./Logik.js";
import { fileURLToPath } from 'url';

const app = express();

const host = 'localhost';
const port = 8000;
//http://localhost:8000/lobby

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("views", __dirname + "/views");
app.set('view engine', 'pug');

app.use(express.json());
app.use(express.static(__dirname + '/filer'));
app.use(sessions({ secret: 'hemmelig', saveUninitialized: true, cookie: {maxAge: 1000 * 60 * 20}, resave: false }));

const game = new Yatzy();

app.post('/lobby', (req, res) => {
    let name = req.body.Brugernavn;
    req.session.Brugernavn = name;
    // res.redirect('/lobby');
});
//får resultater
app.get('/lobby', (req, res) => {
    let name = req.session.Brugernavn;
    res.render('lobby', { name });
    game.setName(name);
});

// send player results.
app.post('/lobby',(req,res)=>{
    let indsend = game.playerResults;
    res.render('Lobby', indsend);
})


app.post('/game',(req,res) => {
    let holds = req.body.holds;

    if (holds.length !== 5){
        return res.status(400).send("holds skal have 5 booleans")
    }

    let values = game.throwDice(holds);

    res.json({
        values: values,
        throwCount: game.getThrowCount(),
        results: game.getResults(),
        sum: game.getSum(),
        total: game.getTotal()
    })

})











app.listen(port,host, () => console.log('Lytter på port ' + port + ' ...'));

