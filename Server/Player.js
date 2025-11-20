import {Yatzy} from "./Logik.js";

export class Player{

    constructor(name,gameid) {
        this._score = 0;
        this._name = name;
        this._gameid = gameid;
        this.game = new Yatzy();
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