import {Yatzy} from "./Logik.js";
import {name} from "pug";

export class Player{

    constructor(name,gameid) {
        this._score = 0;
        this._name = name;
        this._gameid = gameid;
        //giver playerResults til spiller da de ellers er undefined når gameoverMetode tjekker
        this.playerResults = new Array(15).fill({name: name, value: 0, setFixed: false});
        this.game = new Yatzy(this);
    };

    checkGameOver(index){
        this.game.opdPlayerResult(index);


        return this.playerResults.every(p=> p.setFixed);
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