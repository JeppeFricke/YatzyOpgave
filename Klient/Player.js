import {name} from "pug";

export class Player{

    constructor(name) {
        this._score = 0
        this._name = name;
    }


    get name() {
        return this._name;
    }

    get score() {
        return this._score;
    }
}