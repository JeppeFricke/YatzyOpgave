import {AppFacade} from "./Facade.js";

const app = new AppFacade();

let hold = app.getHolds();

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
        let data = await app.getThrowDice();

        // Opdater HTML så terninger viser de rigtige sider
        data.values.forEach((val, i) => {
            const terningeDiv = document.getElementById("terning" + (i + 1));
            if (hold[i]) {
                terningeDiv.classList.add('held');
            } else
                terningeDiv.className = "terning terning-" + val;
        });

        // Let throwCount = game.getThrowCount();
        const throwCount = await app.getThrowcount();
        turn.textContent = 'Turn: ' + throwCount;
        roll.disabled = throwCount >= 3;

        await updaterResult()
    } catch (err) {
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
        if (!hold[i]) {
            // kun hvis den ikke er låst
            app.setHolds(i)
            // hold[i] = true;
            t.classList.add('held');     // CSS markerer den som låst
        }
    })
})


//---------------- Dette er anden div ----------------
async function updaterResult() {
    const resultButton = divResult.querySelectorAll(".result");

    const [results, total, sum, throwCount]
        = await Promise.all([
        app.getResult(),
        app.getTotal(),
        app.getSum(),
        app.getThrowcount()
    ]);

    resultButton.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;

            app.opdPlayerResult(i);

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
            app.resetThrowCount();

            turn.textContent = 'Turn: ' + throwCount;
        });
    });

    // Sætter resultatet ind på div. pladser
    const totalBox = document.querySelector('#totalbox');
    const sumBox = document.querySelector('#sumbox');

    resultButton.forEach((btn, i) => {
        if (!btn.classList.contains('locked')) {
            btn.textContent = String(results[i]);
            totalBox.value = String(total)
            sumBox.value = String(sum);
            btn.disabled = false;
        }
    });
}








