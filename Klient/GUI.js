import {AppFacade} from "./Facade.js";

const app = new AppFacade();

console.log("GUI.js loaded");

// Lav et nyt spil
// const game = new Yatzy();

// Find roll knap
let hold = new Array(5).fill(false);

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
];

const terninger = document.querySelectorAll('.terning')
const turn = document.getElementById('Turn')
let roll = document.getElementById('Roll');
const divResult = document.getElementById('Resultat')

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
document.addEventListener("DOMContentLoaded", () => {
    opret();
});

// Når der trykkes på knap -> rul alle 5 terninger
roll.addEventListener('click', async () => {
 try {
     let data = await app.throwDice(hold);

     // Opdater HTML så terninger viser de rigtige sider
     data.values.forEach((val, i) => {
         console.log(val);
         const terningeDiv = document.getElementById("terning" + (i + 1));
         terningeDiv.className = "terning terning-" + val;
     });

     // Let throwCount = game.getThrowCount();
     const throwCount = await app.getThrowcount();
     turn.textContent = 'Turn: ' + throwCount;
     roll.disabled = throwCount >= 3;

     await updaterResult()
 } catch (err){
     console.error("Fejl: ", err);
     alert("Nogik gik galt: " + err.message);
 }
});

/*
Dette gør at for hver terning tilføjer vi en eventlistener der ændrer
hold til den modsatte værdi ved da ! ændrer det til det modsatte.
classlist.toggle putter en token på hvilket vi kan bruge i css
* */
terninger.forEach((t, i) => {
    t.addEventListener('click', () => {
        hold[i] = !hold[i];
        t.classList.toggle('held')
    })
})


//---------------- Dette er anden div ----------------
//UpdaterResult skal nok tilpasses lidt
async function updaterResult() {
    const resultButton = divResult.querySelectorAll(".result");

    const [results, total, sum, throwCount]
        = await Promise.all([
        app.getResult(),
        app.getTotal(),
        app.getSum(),
        app.getThrowcount(),
    ]);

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
            hold.fill(false);
            roll.disabled = false;
            // game.resetThrowCount();
            turn.textContent = 'Turn: ' + app.getThrowcount;
        });
    });

    // Sætter resultatet ind på div. pladser
    const totalBox = document.querySelector('#totalbox');
    const sumBox = document.querySelector('#sumbox');

    resultButton.forEach((btn, i) => {
        if (!btn.classList.contains('locked')) {
            btn.textContent = String(results[i]);
            totalBox.value = String(app.getTotal)
            sumBox.value = String(app.getSum);
            btn.disabled = false;
        }
    });
}








