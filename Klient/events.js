import {Yatzy} from "../Server/Logik.js"

// Lav et nyt spil
const game = new Yatzy();

//find roll knap
let hold = new Array(5);
hold.fill(false);

const labels = [
    '1-s',
    '2-s',
    '3-s',
    '4-s',
    '5-s',
    '6-s',
    "One pair",
    "Two pairs",
    "Three same",
    "Four same",
    "Full house",
    "Small straight",
    "Large straight",
    "Chance",
    "Yatzy"
]

const terninger = document.querySelectorAll('.terning')
const turn = document.querySelector('#Turn')
let roll = document.querySelector('#Roll');
const divResult = document.querySelector('#Resultat')
let haftBonus = false;

function opret() {
    for (let i = 0; i < labels.length; i++) {
        divResult.innerHTML +=
            `<p>
            <span class="label">${labels[i]}:</span>
            <button class="result">0</button>
            </p>
            `;
    }
}

// Opretter labels og knapper til resultaterne
opret();
// Laver listener på resultatknapperne, så man kan trykke og vælge 1 resultat pr. runde
lockResult()

//når der trykkes på knap -> rul alle 5 terninger
roll.addEventListener('click', () => {

    //lige nu ingen hold (false)
    game.throwDice(hold)

    //hent værdier fra spillet
    const values = game.getValues();

    //opdater HTML så terninger viser de rigtige sider
    values.forEach((val, i) => {
        if (!hold[i]) {
            const terningeDiv = document.getElementById("terning" + (i + 1));
            terningeDiv.className = "terning terning-" + val;
        }
    });

    let throwCount = game.getThrowCount();
    let changeTurn = turn.textContent = 'Turn: ' + throwCount;
    if (game.getThrowCount() !== 3) {
        changeTurn;
    } else {
        roll.disabled = true;
        changeTurn;
    }
    opdaterResultat()
})

/*
dette gør at for hver terning tilføjer vi en eventlistener der ændrer
hold til den modsatte værdi ved da ! ændrer det til det modsatte.
classlist.toggle putter en token på hvilket vi kan bruge i css
* */
terninger.forEach((t, i) => {
    t.addEventListener('click', () => {
        hold[i] = !hold[i];
        t.classList.toggle('held')
    })
})


//----------------dette er anden div----------------
function opdaterResultat() {
    const results = game.getResults();
    const resultButton = divResult.querySelectorAll(".result");

    resultButton.forEach((btn, i) => {
        if (!btn.disabled || !btn.classList.contains('locked')) {
            btn.textContent = String(results[i]);
        }
    });

    // efter roll → gør ulåste knapper aktive igen
    resultButton.forEach((btn) => {
        if (!btn.classList.contains('locked')) {
            btn.disabled = false;
        }
    });
}

function lockResult() {
    const resultButton = divResult.querySelectorAll(".result");

    resultButton.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return; // allerede låst

            let value = Number(btn.textContent);

            let sum = document.querySelector('#sumbox');
            let total = document.querySelector('#totalbox');
            let bonus = document.querySelector('#bonusbox');

            if (i <= 5) {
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

            // lås den valgte knap permanent
            btn.disabled = true;
            btn.classList.add('locked');

            // lås alle knapper midlertidigt
            resultButton.forEach((r) => {
                if (!r.classList.contains('locked')) {
                    r.disabled = true;
                }
            });
            reset();

        });
    });
}

function reset() {// reset runde
    hold.fill(false);
    roll.disabled = false;
    game.resetThrowCount();
    turn.textContent = 'Turn: ' + game.getThrowCount();
}








