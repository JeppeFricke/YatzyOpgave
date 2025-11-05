import {Yatzy}  from "./Server/Logik.js"
import{assert} from "chai";

describe("Yatzy logik", () => {
    it("opdaterer sum korrekt med opdSum", () => {
        let spil = new Yatzy(); // Opretter en instans af Yatzy

        // Initial sum skal være 0
        assert.equal(spil.getSum(), 0);

        // Tilføj 15 til sum
        spil.opdSum(15);
        assert.equal(spil.getSum(), 15);

        // Tilføj 10 mere
        spil.opdSum(10);
        assert.equal(spil.getSum(), 25); // 15 + 10 = 25
    });
});