export class Yatzy {
    constructor() {
        this.values = new Array(5).fill(0); // 5 terninger med 0 værdi
        this.throwCount = 0;
        this.playerResults = {};

        for (let i = 0; i < 15; i++) {
            this.playerResults[i] = {value: 0, fixed: false};
        }
    }

    getSum() {
        let sum = 0;
        for (const r of this.results) {
            if (r.fixed === true) {
                sum += r.value;
            }
        }
        return sum;
    }

    getBonus() {
        let sum = 0;
        for (let i = 0; i < 5; i++) {
            sum += this.results[i];
        }
        return sum >= 63 ? 50 : 0;
    }

    getTotal() {
        let sum = 0;
        for (const r of this.results) {
            if (r.fixed === true) {
                sum += r.value;
            }
        }
        return sum;
    }

    /**
     * Returns the 5 face values of the dice.
     */
    getValues() {
        return this.values;
    }

    /**
     * Returns the number of times the 5 dice has been thrown.
     */
    getThrowCount() {
        return this.throwCount;
    }

    /**
     * Resets the throw count.
     */
    resetThrowCount() {
        this.throwCount = 0;
    }

    /**
     * Rolls the 5 dice. Only roll dice that are not hold. Pre: holds contain 5
     * boolean values.
     */
    throwDice(holds) {
        for (let i = 0; i < holds.length; i++) {
            if (!holds[i]) {
                this.values[i] = Math.floor(Math.random() * 6) + 1;
            }
        }
        this.throwCount++;
        return this.values;
    }

// -------------------------------------------------------------------------

    /**
     * Return all results possible with the current face values.<br/>
     * The order of the results is the same as on the score board.<br/>
     * Note: This is an optional method. Comment this method out,<br/>
     * if you don't want use it.
     */
    getResults() {
        let results = [15];
        for (let i = 0; i <= 5; i++) {
            results[i] = this.sameValuePoints(i + 1);
        }
        results[6] = this.onePairPoints();
        results[7] = this.twoPairPoints();
        results[8] = this.threeSamePoints();
        results[9] = this.fourSamePoints();
        results[10] = this.fullHousePoints();
        results[11] = this.smallStraightPoints();
        results[12] = this.largeStraightPoints();
        results[13] = this.chancePoints();
        results[14] = this.yatzyPoints();

        return results;
    }

    opdRes(i){

        if (this.results[i] <= 5) {
            game.opdSum(value);
            sum.value = game.getSum();
        }

        if (game.getSum() >= 63 && !haftBonus) { //bruger haftBonus for kun at give bonus en gang
            bonus.value = game.getBonus();
            game.opdTotal(game.getBonus());
            haftBonus = true;
        }

        game.opdTotal(value);
        total.value = game.getTotal();
    }

// -------------------------------------------------------------------------

    /**
     * // Return an int[7] containing the frequency of face values.
     * // Frequency at index v is the number of dice with the face value v, 1 <= v <= 6.
     * // Index 0 is not used.
     * // Note: This method can be used in several of the following methods.
     * */

    frequency() {
        const frequencyArray = new Array(7).fill(0);
        for (let i = 0; i < this.values.length; i++) {
            frequencyArray[this.values[i]]++;
        }
        return frequencyArray;
    }

    /**
     * Return same-value points for the given face value.<br/>
     * Returns 0, if no dice has the given face value.<br/>
     * Pre: 1 <= value <= 6;
     */
    sameValuePoints(value) {
        let result = 0;
        let frequencyArray = this.frequency();

        result = frequencyArray[value] * value;
        return result;
    }

    /**
     * Return points for one pair (for the face value giving the highest points).<br/>
     * Return 0, if there aren't 2 dice with the same face value.
     */
    onePairPoints() {
        let result = 0;
        let frequencyArray = this.frequency();

        for (let i = 0; i < frequencyArray.length; i++) {
            if (frequencyArray[i] >= 2) {
                result = i * 2;
            }
        }
        return result;
    }

    /**
     * Return points for two pairs<br/>
     * (for the 2 face values giving the highest points).<br/>
     * Return 0, if there aren't 2 dice with the same face value<br/>
     * and 2 other dice with the same but different face value.
     */
    twoPairPoints() {
        let result = 0;
        let pairCounter = 0;
        let frequencyArray = this.frequency();

        for (let i = 1; i < frequencyArray.length; i++) {
            if (frequencyArray[i] >= 2) {
                result += i * 2;
                pairCounter++;
            }
        }
        if (pairCounter !== 2) {
            result = 0;
        }
        return result;
    }

    /**
     * Return points for 3 of a kind.<br/>
     * Return 0, if there aren't 3 dice with the same face value.
     */
    threeSamePoints() {
        let result = 0;
        let frequencyArray = this.frequency();

        for (let i = 0; i < frequencyArray.length; i++) {
            if (frequencyArray[i] >= 3) {
                result = i * 3;
            }
        }
        return result;
    }

    /**
     * Return points for 4 of a kind.<br/>
     * Return 0, if there aren't 4 dice with the same face value.
     */
    fourSamePoints() {
        let result = 0;
        let frequencyArray = this.frequency();

        for (let i = 0; i < frequencyArray.length; i++) {
            if (frequencyArray[i] >= 4) {
                result = i * 4;
            }
        }
        return result;
    }

    /**
     * Return points for full house.<br/>
     * Return 0, if there aren't 3 dice with the same face value<br/>
     * and 2 other dice with the same but different face value.
     */
    fullHousePoints() {
        let result = 0;
        let frequencyArray = this.frequency();
        let pairCount = 0;
        let tripleCount = 0;

        for (let i = 0; i < frequencyArray.length; i++) {
            if (frequencyArray[i] === 3) {
                result += i * 3;
                tripleCount++;
            } else if (frequencyArray[i] === 2) {
                result += i * 2;
                pairCount++;
            }
        }
        if (tripleCount !== 1 || pairCount !== 1) {
            result = 0;
        }
        return result;
    }

    /**
     * Return points for small straight.<br/>
     * Return 0, if the dice aren't showing 1,2,3,4,5.
     */
    smallStraightPoints() {
        let result = 0;
        let isStraight = true;
        let frequencyArray = this.frequency();

        for (let i = 1; i < frequencyArray.length - 1; i++) {
            if (frequencyArray[i] !== 1) {
                isStraight = false;
            }
        }
        if (isStraight) {
            result = 15;
        }
        return result;
    }

    /**
     * Return points for large straight.<br/>
     * Return 0, if the dice aren't showing 2,3,4,5,6.
     */
    largeStraightPoints() {
        let result = 0;
        let frequencyArray = this.frequency();
        let largeStraight = [0, 0, 1, 1, 1, 1, 1];

        if (this.arraysEqual(frequencyArray, largeStraight)) {
            result = 20;
        }
        return result;
    }

    arraysEqual(a, b) {
        return a.length === b.length && a.every((val, index) => val === b[index]);
    }

    /**
     * Return points for chance (the sum of face values).
     */
    chancePoints() {
        let result = 0;
        for (let number of this.values) {
            result += number;
        }
        return result;
    }

    /**
     * Return points for yatzy (50 points).<br/>
     * Return 0, if there aren't 5 dice with the same face value.
     */
    yatzyPoints() {
        let result = 0;
        let frequencyArray = this.frequency();

        for (let i = 1; i <= 6; i++) {
            if (frequencyArray[i] === 5) {
                result = 50;
            }
        }
        return result;
    }
}