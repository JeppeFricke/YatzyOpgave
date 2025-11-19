import {name} from "pug";
import {Yatzy} from "./Logik.js";

export class Player{

    constructor(playerid, name,gameid) {
        this._score = 0
        this._name = name;
        this.gameid = gameid;
        this.logic = new Yatzy();
        this.holds = [false,false,false,false,false];
        //Gem values
        //SPillerresults
        this.playerid = crypto.randomUUID();
    }


    get name() {
        return this._name;
    }

    get score() {
        return this._score;
    }
    resetround(){
        this.holds.fill(false);
        this.logic.resetThrowCount();
    }

    get playerid(){
        return this.playerid;
    }



}