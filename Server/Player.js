import {Yatzy} from "./Logik.js";
import {name} from "pug";

export class Player{

    constructor(name,gameid) {
        this._score = 0;
        this._name = name;
        this._gameid = gameid;
        this.playerResults = new Array(15).fill({name: name, value: 0, setFixed: false});
        this.game = new Yatzy(this);
    }


    getName() {
        return this._name;
    }

    getScore() {
        return this._score;
    }


    get gameid() {
        return this._gameid;
    }

    resetround(){
        this.holds.fill(false);
        this.game.resetThrowCount();
    }
}