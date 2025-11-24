import {Yatzy} from "./Logik.js";

export class Player{

    constructor(name,gameid) {
        this._score = 0;
        this._name = name;
        this._gameid = gameid;
        this.game = new Yatzy(this);
    };

    /**
     *kontrollerer om spillet slutter.
     * @param index
     * @returns boolean
     */
    checkGameOver(index){
        this.game.opdPlayerResult(index);
        return this.game.playerResults.every(p=> p.setFixed);
    }

    getName() {
        return this._name;
    }

    get gameid() {
        return this._gameid;
    }

    resetround(){
        this.game._holds.fill(false);
        this.game.resetThrowCount();
    }
}