import express from 'express';
import sessions from 'express-session';
import path from 'path';
import {Yatzy} from "./Logik.js";
import { fileURLToPath } from 'url';

const app = express();

const host = 'localhost';
const port = 8000;
//http://localhost:8000

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
app.use(express.static(__dirname + '/filer'));
app.use(sessions({ secret: 'hemmelig', saveUninitialized: true, cookie: { maxAge: 1000 * 60 * 20 }, resave: false }));

const game = new Yatzy();

let players = [{name: "", id: 0}];
let id = 0;











app.listen(port,host, () => console.log('Lytter på port ' + port + ' ...'));

