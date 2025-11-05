import {Yatzy} from "../Server/Logik.js"

// Lav et nyt spil
const game = new Yatzy();

//find roll knap
let hold = new Array(5).fill(false);
let sum = document.querySelector("#sum")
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
opdAktResultat()

//når der trykkes på knap -> rul alle 5 terninger
roll.addEventListener('click', () => {

    //lige nu ingen hold (false)
    game.throwDice(hold)

    //hent værdier fra spillet
    const values = game.getValues();

    //opdater HTML så terninger viser de rigtige sider
    values.forEach((val, i) => {
        if (!hold[i]) { // muligvis slet denne if da vi kontrollerer i logik i throwdice[holds]
            const terningeDiv = document.getElementById("terning" + (i + 1));
            terningeDiv.className = "terning terning-" + val;
        }
    });

    let throwCount = game.getThrowCount();
    turn.textContent = 'Turn: ' + throwCount;

    if (game.getThrowCount() === 3) {
        roll.disabled = true;
    }

    updaterResult()
    let sum = document.querySelector("#sumbox")
     sum.textContent = 5;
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
function updaterResult() {
    const resultButton = divResult.querySelectorAll(".result");

    resultButton.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;

            game.opdPlayerResult(i);

            // Lås valgt knap permanent
            btn.disabled = true;
            btn.classList.add('locked');

            // Lås alle andre midlertidigt
            resultButton.forEach((r) => {
                if (!r.classList.contains('locked')) {
                    r.disabled = true;
                }
            });
            reset();
        });
    });
}

function opdAktResultat() {
    const results = game.getResults();
    const resultButton = divResult.querySelectorAll(".result");

    resultButton.forEach((btn, i) => {
        if (!btn.classList.contains('locked')) {
            btn.textContent = String(results[i]);
            btn.disabled = false;
        }
    });
}

function reset() {// reset runde
    hold.fill(false);
    roll.disabled = false;
    game.resetThrowCount();
    turn.textContent = 'Turn: ' + game.getThrowCount();
}








